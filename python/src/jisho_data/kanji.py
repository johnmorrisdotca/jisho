"""Kanji: school grades, JLPT levels, readings and meanings."""

import re
import unicodedata
from collections.abc import Iterable
from dataclasses import dataclass
from functools import cache
from typing import Literal

from ._data import SPACE, character_class, need_int, need_text, read

JlptLevel = Literal["N5", "N4", "N3", "N2", "N1"]

#: KANJIDIC2's grades: 1 to 6 elementary school, 8 the rest of the jōyō kanji, 9 and 10 kanji for names.
SCHOOL_GRADES: tuple[int, ...] = (1, 2, 3, 4, 5, 6, 8, 9, 10)
ELEMENTARY_GRADES: tuple[int, ...] = (1, 2, 3, 4, 5, 6)
JOYO_GRADES: tuple[int, ...] = (1, 2, 3, 4, 5, 6, 8)
JLPT_LEVELS: tuple[JlptLevel, ...] = ("N5", "N4", "N3", "N2", "N1")


@dataclass(frozen=True)
class Kanji:
    """One kanji."""

    kanji: str
    strokes: int
    grade: int
    level: JlptLevel | None
    #: Its rank among kanji in newspapers, if it has one.
    frequency: int | None
    on: tuple[str, ...]
    #: A dot divides the stem from the okurigana, and a hyphen marks a prefix or suffix.
    kun: tuple[str, ...]
    meanings: tuple[str, ...]
    meanings_fr: tuple[str, ...]


@cache
def kanji_table() -> tuple[Kanji, ...]:
    """Every kanji with a school grade, which holds every one on the JLPT lists."""
    return tuple(
        Kanji(
            kanji,
            strokes,
            grade,
            level or None,
            frequency or None,
            tuple(on),
            tuple(kun),
            tuple(meanings),
            tuple(french),
        )
        for kanji, strokes, grade, level, frequency, on, kun, meanings, french in read("kanji")["rows"]
    )


@cache
def _by_character() -> dict[str, Kanji]:
    return {one.kanji: one for one in kanji_table()}


def kanji_entry(kanji: str) -> Kanji | None:
    """The entry of one kanji, or ``None``."""
    need_text("kanji", kanji)
    return _by_character().get(kanji)


def kanji_of_grade(grade: int) -> list[str]:
    """The kanji of a school grade."""
    need_int("grade", grade)
    if grade not in SCHOOL_GRADES:
        raise ValueError(f"there is no school grade {grade}: see SCHOOL_GRADES")
    return list(read("grades")["grades"].get(str(grade), ""))


def grade_of(kanji: str) -> int | None:
    """The school grade of a kanji, or ``None``."""
    need_text("kanji", kanji)
    if len(kanji) != 1:
        return None
    grades = read("grades")["grades"]
    return next((grade for grade in SCHOOL_GRADES if kanji in grades.get(str(grade), "")), None)


def kanji_of_level(level: str) -> list[str]:
    """The kanji of a JLPT level, in the order of Jonathan Waller's list."""
    need_text("level", level)
    if level not in JLPT_LEVELS:
        raise ValueError(f"there is no JLPT level {level!r}: use one of {', '.join(JLPT_LEVELS)}")
    return list(read("jlpt")["levels"].get(level, ""))


def level_of(kanji: str) -> JlptLevel | None:
    """The JLPT level of a kanji, or ``None``."""
    need_text("kanji", kanji)
    if len(kanji) != 1:
        return None
    levels = read("jlpt")["levels"]
    return next((level for level in JLPT_LEVELS if kanji in levels.get(level, "")), None)


@cache
def _han() -> re.Pattern[str]:
    return re.compile(character_class("han"))


def kanji_in(text: str) -> list[str]:
    """The kanji in a text, each once, in the order met."""
    need_text("text", text)
    return list(dict.fromkeys(each for each in text if each != "々" and _han().fullmatch(each)))


_SELECTORS = re.compile("[\ufe00-\ufe0f\U000e0100-\U000e01ef]")
_NEEDS_NFKC = re.compile("[\u3099\u309a\uff01-\uff9f]")
_KANA = re.compile("[ぁ-ゖァ-ヺー]")


def search_kanji(text: str, kanji: Iterable[Kanji] | None = None) -> list[Kanji]:
    """Kanji found by the character, a reading or a meaning in English or French: whole matches first."""
    need_text("text", text)
    rows = kanji_table() if kanji is None else tuple(kanji)
    typed = _SELECTORS.sub("", text.strip(SPACE))
    needle = (unicodedata.normalize("NFKC", typed) if _NEEDS_NFKC.search(typed) else typed).lower()
    if not needle:
        return []

    def bare(reading: str) -> str:
        return reading.replace(".", "").replace("-", "")

    said = bare(needle) if _KANA.search(needle) else ""
    hiragana = re.sub("[ァ-ヶ]", lambda one: chr(ord(one[0]) - 0x60), said)
    katakana = re.sub("[ぁ-ゖ]", lambda one: chr(ord(one[0]) + 0x60), said)

    def words(one: Kanji) -> list[str]:
        return [word.lower() for word in (*one.meanings, *one.meanings_fr)]

    def commonest(one: Kanji) -> float:
        return float("inf") if one.frequency is None else one.frequency

    character = typed if any(one.kanji == typed for one in rows) else needle
    exact = [
        one
        for one in rows
        if one.kanji == character
        or (said and any(bare(reading) in (hiragana, katakana) for reading in (*one.on, *one.kun)))
        or needle in words(one)
    ]
    first = {id(one) for one in exact}
    held = [
        one
        for one in rows
        if id(one) not in first
        and (
            (said and any(hiragana in bare(kun) or katakana in bare(kun) for kun in one.kun))
            or any(needle in word for word in words(one))
        )
    ]
    return sorted(exact, key=commonest) + sorted(held, key=commonest)

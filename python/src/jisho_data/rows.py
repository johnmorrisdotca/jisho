"""A row of the dictionary read into words, and the tools for what a lookup returned."""

import re
from collections.abc import Iterable, Sequence
from dataclasses import dataclass, field, replace
from functools import cache

from ._data import need_text, read, units
from .text import fold_kana, form_key, normalize_text

_UNRANKED = 100_000
_BAND = 500
_TAG_OF_LETTER = {
    "n": "news1",
    "m": "news2",
    "i": "ichi1",
    "j": "ichi2",
    "s": "spec1",
    "t": "spec2",
    "g": "gai1",
    "h": "gai2",
}
_TAG_FIELD = "\ue000"
_MEANING_MAX = 60

#: The marks of the senses that safe mode leaves out.
SAFE_MARKS: tuple[str, ...] = ("vulg", "X", "sens", "derog")


@dataclass(frozen=True)
class Sense:
    """One sense of a word."""

    #: JMdict's marks, such as ``uk`` or ``col``.
    marks: tuple[str, ...]
    #: Dictionary kinds, such as ``noun`` or ``verb``.
    tags: tuple[str, ...]
    glosses: tuple[str, ...]


@dataclass(frozen=True)
class Word:
    """A word as a lookup gives it."""

    #: The written form asked for, or the usual one.
    written: str
    reading: str
    forms: tuple[str, ...]
    #: A short English meaning.
    meaning: str
    senses: tuple[Sense, ...]
    tags: tuple[str, ...]
    #: Letters for the kinds of word JMdict gives it.
    kinds: str
    common: bool
    #: How common it is: lower is more common.
    rank: int
    #: JMdict's priority tags.
    priority: tuple[str, ...]
    #: The number of the JMdict entry.
    id: int | None = None
    #: The senses a search by topic matched.
    matching_senses: tuple[Sense, ...] | None = None
    _place: int | None = field(default=None, compare=False, repr=False)


@dataclass(frozen=True)
class Row:
    """A row as stored."""

    reading: str
    forms: tuple[str, ...]
    senses: tuple[Sense, ...]
    kinds: str
    common: bool
    usually_kana: bool
    priority: str
    id: int | None
    aside: str | None


@cache
def _tags_of_mask(packed: str) -> tuple[str, ...]:
    mask = int(packed, 36)
    return tuple(tag["id"] for at, tag in enumerate(read("tags")["tags"]) if mask & (1 << at))


def read_row(line: str) -> Row:
    reading, forms, whole, *senses = line.split("\t")
    tags = senses.pop()[len(_TAG_FIELD) :].split(",") if senses and senses[-1].startswith(_TAG_FIELD) else None
    plain, mark, aside = whole.partition("^")
    stored, hashed, number = plain.partition("#")
    flags, _, priority = stored.partition("~")

    def sense(at: int, one: str) -> Sense:
        marked, *glosses = one.split("¦")
        # Every row of the data carries its senses' tags.
        kinds = _tags_of_mask(tags[at]) if tags is not None else ("other",)
        return Sense(tuple(marked.split(",")) if marked else (), kinds, tuple(glosses))

    return Row(
        reading,
        tuple(forms.split("|")) if forms else (),
        tuple(sense(at, one) for at, one in enumerate(senses)),
        flags.replace("C", "").replace("U", ""),
        "C" in flags,
        "U" in flags,
        priority,
        int(number, 36) if hashed else None,
        aside if mark else None,
    )


def priority_tags(stored: str) -> list[str]:
    """The priority tags a stored code stands for."""
    need_text("stored", stored)
    letters = [_TAG_OF_LETTER[one] for one in re.sub(r"[0-9]+\Z", "", stored) if one in _TAG_OF_LETTER]
    band = re.search(r"[0-9]{2}\Z", stored)
    return [*letters, f"nf{band[0]}"] if band else letters


def rank_of_tags(tags: Iterable[str]) -> int:
    """A word's rank from its priority tags: lower is more common."""
    if isinstance(tags, str):
        raise TypeError("tags must be a list of tags, not one str")
    listed = list(tags)
    for tag in listed:
        band = re.fullmatch(r"nf([0-9]{2})", tag)
        if band:
            return (int(band[1]) - 1) * _BAND + _BAND // 2
    if any(tag in ("news1", "ichi1", "spec1", "gai1") for tag in listed):
        return 12_000
    if any(tag in ("news2", "ichi2", "spec2", "gai2") for tag in listed):
        return 24_000
    return _UNRANKED


def meaning_from(senses: Iterable[Sense]) -> str:
    """A short meaning: up to three glosses of the first two senses, at most 60 characters after the first."""
    text = ""
    for sense in [one for one in senses if one.glosses][:2]:
        for at, gloss in enumerate(sense.glosses[:3]):
            following = gloss if not text else f"{text}{'; ' if at == 0 else ', '}{gloss}"
            if text and units(following) > _MEANING_MAX:
                return text
            text = following
    return text


def _tags_of(senses: Iterable[Sense]) -> tuple[str, ...]:
    return tuple(sorted({tag for sense in senses for tag in sense.tags}))


def shown_as(row: Row, key: str) -> str:
    return next((form for form in row.forms if form_key(form) == key), key)


def shown(row: Row) -> str:
    return row.reading if row.usually_kana or not row.forms else row.forms[0]


def word_of(row: Row, written: str) -> Word:
    priority = priority_tags(row.priority)
    return Word(
        written,
        row.reading,
        row.forms,
        meaning_from(row.senses),
        row.senses,
        _tags_of(row.senses),
        row.kinds,
        row.common,
        rank_of_tags(priority),
        tuple(priority),
        row.id,
    )


def _place(rank: int, mark: str, bound: bool) -> int:
    if mark == "3":
        place = -1
    else:
        step = 2 if mark == "2" else 1 if rank >= _UNRANKED else 0
        further = 10_000 if mark == "1" and rank < _UNRANKED else 0
        place = step * 1_000_000 + rank + further
    return place * 2 + (1 if bound and rank < _UNRANKED else 0)


def word_as(row: Row, written: str) -> Word:
    word = word_of(row, written)
    if row.aside is None:
        return word
    at = row.forms.index(written) if written in row.forms else -1
    mark = row.aside[at] if 0 <= at < len(row.aside) else "0"
    return replace(word, _place=_place(word.rank, mark, row.aside.endswith("b")))


def usual_place(word: Word) -> int:
    return _place(word.rank, "0", False) if word._place is None else word._place


_NOT_JAPANESE = re.compile("[^\u3041-\u3096\u30a1-\u30fa\u30fc\u3400-\u9fff々]")


def _compared(text: str) -> str:
    return fold_kana(form_key(text)).lower() if _NOT_JAPANESE.search(text) else fold_kana(text)


def _named(word: Word, names: set[str]) -> bool:
    return _compared(word.reading) in names or any(_compared(form) in names for form in word.forms)


def texts(name: str, listed: Sequence[str]) -> tuple[str, ...]:
    """A list of texts, read once. A single text is refused, since it would be searched letter by letter."""
    if not isinstance(listed, str) and isinstance(listed, Iterable):
        held = tuple(listed)
        if all(isinstance(one, str) for one in held):
            return held
    raise TypeError(f"{name} must be a list of texts")


def _folded(name: str, listed: Sequence[str]) -> set[str]:
    return {_compared(normalize_text(one)) for one in texts(name, listed)}


def without_words(words: Iterable[Word], listed: Sequence[str]) -> list[Word]:
    """The words whose reading and forms are not on a list."""
    names = _folded("listed", listed)
    return [word for word in words if not _named(word, names)]


def only_words(words: Iterable[Word], listed: Sequence[str]) -> list[Word]:
    """The words whose reading or a form is on a list."""
    names = _folded("listed", listed)
    return [word for word in words if _named(word, names)]


def has_marks(word: Word, marks: Sequence[str]) -> bool:
    """Whether a sense of the word carries one of these marks."""
    marks = texts("marks", marks)
    return any(mark in marks for sense in word.senses for mark in sense.marks)


def without_marks(words: Iterable[Word], marks: Sequence[str]) -> list[Word]:
    """The words without the senses that carry these marks. A word with no sense left is dropped."""
    marks = texts("marks", marks)
    out = []
    for word in words:
        senses = tuple(sense for sense in word.senses if not any(mark in marks for mark in sense.marks))
        if not senses:
            continue
        matching = word.matching_senses
        out.append(
            replace(
                word,
                senses=senses,
                matching_senses=None if matching is None else tuple(one for one in matching if one in senses),
                tags=_tags_of(senses),
                meaning=meaning_from(senses),
                # JavaScript gives a new object here, which has lost its place among a word's spellings.
                _place=None,
            )
        )
    return out


def commonest_first(words: Iterable[Word]) -> list[Word]:
    """The words by rank, the most common first."""
    return sorted(words, key=lambda word: word.rank)

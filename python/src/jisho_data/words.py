"""Words of JMdict, looked up by reading, written form, English meaning or a kanji in them."""

from bisect import bisect_right
from collections.abc import Sequence
from dataclasses import dataclass, replace
from functools import cache
from math import floor, isfinite
from typing import Literal

from ._data import key_order, need_text, piece, read
from .kanji import Kanji, kanji_entry, kanji_in
from .romaji import kana_from_romaji
from .rows import (
    Row,
    Sense,
    Word,
    only_words,
    read_row,
    shown,
    shown_as,
    texts,
    usual_place,
    without_words,
    word_as,
    word_of,
)
from .text import (
    fold_kana,
    form_key,
    is_kana,
    key_of,
    normalize_text,
    reading_key,
    terms,
    without_asides,
)

Mode = Literal["safe", "unfiltered"]

_FIND_MOST = 20
_HEADLINE, _EXACT, _HOLDS = 0, 1, 2
_EXACT_PENALTY = 20_000


@dataclass(frozen=True)
class Tag:
    """A dictionary kind, named in English, Japanese and French."""

    id: str
    en: str
    ja: str
    reading: str
    fr: str
    parent: str | None


def release() -> str:
    """The date of the JMdict release the words are made from."""
    return str(read("manifest")["release"])


def tags() -> list[Tag]:
    """The dictionary kinds a word can carry."""
    return [
        Tag(
            tag["id"],
            tag["en"],
            tag["ja"],
            tag["reading"],
            tag["fr"],
            tag.get("parent"),
        )
        for tag in read("tags")["tags"]
    ]


def _unfiltered(mode: str) -> bool:
    if mode not in ("safe", "unfiltered"):
        raise ValueError(f'unknown mode {mode!r}: use "safe" or "unfiltered"')
    return mode == "unfiltered"


@cache
def _starts(name: str) -> list[bytes]:
    return [key_order(start) for start in read("manifest")["sets"][name]]


def _lines(name: str, key: str, by_reading: bool = False) -> list[str] | None:
    at = max(0, bisect_right(_starts(name), key_order(key)) - 1)
    return piece(name, at, by_reading).get(key)


def _load(keys: Sequence[str], unfiltered: bool) -> dict[str, list[Row]]:
    """The rows of each key, kana keys first."""
    kana = [key for key in keys if is_kana(key)]
    written = [key for key in keys if not is_kana(key)]
    readings_of = {}
    for text in written:
        lines = (_lines("extra-forms", text) if unfiltered else None) or _lines("forms", text) or []
        readings_of[text] = [reading for line in lines for reading in line[line.index("\t") + 1 :].split("|")]

    def rows(key: str) -> list[Row]:
        lines = (_lines("extra-readings", key, True) if unfiltered else None) or _lines("readings", key, True) or []
        return [read_row(line) for line in lines]

    entries = {text: rows(text) for text in kana}
    for text in written:
        entries[text] = [
            row
            for reading in readings_of[text]
            for row in rows(reading_key(reading))
            if row.reading == reading
            and (any(form_key(form) == text for form in row.forms) or form_key(row.reading) == text)
        ]
    return entries


def _keys(text: str, romaji: bool) -> list[str]:
    plain = normalize_text(text)
    kana = kana_from_romaji(plain) if romaji else []
    return list(dict.fromkeys(key for key in map(key_of, kana or [plain]) if key))


def _lists(block: Sequence[str] | None, allow: Sequence[str] | None) -> tuple[Sequence[str] | None, ...]:
    """Both lists checked before anything is looked up, and held so that a one-pass iterable still counts."""
    return (
        None if block is None else texts("block", block),
        None if allow is None else texts("allow", allow),
    )


def _listed(words: list[Word], block: Sequence[str] | None, allow: Sequence[str] | None) -> list[Word]:
    if block is not None:
        words = without_words(words, block)
    return words if allow is None else only_words(words, allow)


def words_of(
    text: str,
    *,
    romaji: bool = False,
    mode: Mode = "safe",
    block: Sequence[str] | None = None,
    allow: Sequence[str] | None = None,
) -> list[Word]:
    """The words read or written as ``text``, the most usual first.

    ``romaji`` reads Latin letters as kana. Safe mode, the default, leaves out vulgar, X-rated, sensitive and
    derogatory senses; ``mode="unfiltered"`` keeps them. ``block`` leaves words out and ``allow`` keeps only words.
    """
    need_text("text", text)
    unfiltered = _unfiltered(mode)
    block, allow = _lists(block, allow)
    entries = _load(_keys(text, romaji), unfiltered)
    found = []
    for key, rows in entries.items():
        for row in rows:
            found.append(word_of(row, shown(row)) if is_kana(key) else word_as(row, shown_as(row, key)))
    return sorted(_listed(found, block, allow), key=usual_place)


def meaning_of(text: str, *, romaji: bool = False, mode: Mode = "safe") -> str | None:
    """The short English meaning of the most usual word read or written as ``text``."""
    found = words_of(text, romaji=romaji, mode=mode)
    return found[0].meaning if found else None


def _indexed_readings(name: str, key: str, unfiltered: bool) -> list[str]:
    lines = (_lines(f"extra-{name}", key) if unfiltered else None) or _lines(name, key)
    return lines[0][lines[0].index("\t") + 1 :].split("|") if lines else []


def _tag_terms(text: str) -> list[str]:
    return terms(fold_kana(normalize_text(text)))


@cache
def _tag_search() -> dict[str, list[str]]:
    search: dict[str, list[str]] = {}
    for tag in read("tags")["tags"]:
        aliases = [tag["id"], tag["en"], tag["ja"], tag["fr"], tag["reading"]]
        aliases += [alias for words in tag["search"].values() for alias in words]
        for key in dict.fromkeys(" ".join(_tag_terms(alias)) for alias in aliases):
            search.setdefault(key, []).append(tag["id"])
    return search


def _tag_query(text: str) -> tuple[list[str], list[str]] | None:
    """The topics a query names, and the rest of its terms."""
    asked = _tag_terms(text)
    search = _tag_search()
    exact = search.get(" ".join(asked))
    if exact is not None:
        return exact, []
    for size in range(len(asked) - 1, 0, -1):
        prefix = search.get(" ".join(asked[:size]))
        if prefix is not None:
            return prefix, asked[size:]
        suffix = search.get(" ".join(asked[-size:]))
        if suffix is not None:
            return suffix, asked[:-size]
    return None


def _holds(hay: list[str], needle: list[str]) -> bool:
    return bool(needle) and any(hay[at : at + len(needle)] == needle for at in range(len(hay)))


def _tier(word: Word, query: list[str]) -> int | None:
    tier: int | None = None
    place = 0
    for sense in word.senses:
        for gloss in sense.glosses:
            if terms(without_asides(gloss)) == query:
                found = _HEADLINE if place == 0 else _EXACT
            elif _holds(terms(gloss), query):
                found = _HOLDS
            else:
                found = None
            if found is not None:
                tier = min(_HOLDS if tier is None else tier, found)
            place += 1
    return tier


def _search(words: list[Word], text: str) -> list[Word]:
    query = terms(normalize_text(text))
    tag = _tag_query(text)
    found: list[tuple[int, int, int, Word]] = []
    for at, word in enumerate(words):
        tier = _tier(word, query)
        matching: tuple[Sense, ...] = ()
        if tag is not None:
            ids, rest = tag
            matching = tuple(
                sense
                for sense in word.senses
                if any(one in ids for one in sense.tags)
                and (not rest or any(_holds(terms(gloss), rest) for gloss in sense.glosses))
            )
        if tier is None and not matching:
            continue
        group = 0 if tier in (_HEADLINE, _EXACT) else 1 if matching else 2
        score = word.rank + (_EXACT_PENALTY if tier == _EXACT else 0)
        found.append(
            (
                group,
                score,
                at,
                replace(word, matching_senses=matching) if matching else word,
            )
        )
    seen: set[int] = set()
    out = []
    for group, _, _, word in sorted(found, key=lambda one: one[:3]):
        if word.id is not None:
            if group == 1 and word.id in seen:
                continue
            seen.add(word.id)
        out.append(word)
    return out


def _limit(limit: float) -> int:
    if not isinstance(limit, (int, float)):
        raise TypeError(f"limit must be a number, not {type(limit).__name__}")
    if isinstance(limit, float) and not isfinite(limit):
        return 10
    return min(_FIND_MOST, max(1, floor(limit)))


def find_by_meaning(
    text: str,
    *,
    limit: int = 10,
    mode: Mode = "safe",
    block: Sequence[str] | None = None,
    allow: Sequence[str] | None = None,
) -> list[Word]:
    """The words that mean ``text`` in English, or are of the kind it names, at most ``limit`` of them (1 to 20)."""
    need_text("text", text)
    unfiltered = _unfiltered(mode)
    block, allow = _lists(block, allow)
    query = terms(normalize_text(text))
    if not query:
        return []
    most = _limit(limit)

    def english(asked: list[str]) -> list[str]:
        return _indexed_readings("meanings", " ".join(asked[:2]), unfiltered)

    gloss = english(query)
    tag = _tag_query(text)
    tagged: list[str] = []
    if tag is not None:
        ids, rest = tag
        if rest:
            tagged = english(rest)
        else:
            index = read("tags")[mode]
            tagged = [reading for one in ids for reading in index.get(one, [])]
    readings = list(dict.fromkeys([*gloss[:most], *tagged[:most]]))
    if not readings:
        return []
    keys = list(dict.fromkeys(key for one in readings for key in _keys(one, False)))
    entries = _load(keys, unfiltered)
    words: list[Word] = []
    seen: set[tuple[int, str]] = set()
    for rows in entries.values():
        for row in rows:
            if row.id is not None:
                if (row.id, row.reading) in seen:
                    continue
                seen.add((row.id, row.reading))
            words.append(word_of(row, shown(row)))
    return _search(_listed(words, block, allow), text)[:most]


def words_with_kanji(
    kanji: str,
    *,
    limit: int = 10,
    mode: Mode = "safe",
    block: Sequence[str] | None = None,
    allow: Sequence[str] | None = None,
) -> list[Word]:
    """Common words written with a kanji, at most ``limit`` of them (1 to 20)."""
    need_text("kanji", kanji)
    unfiltered = _unfiltered(mode)
    block, allow = _lists(block, allow)
    character = next(iter(kanji_in(form_key(normalize_text(kanji)))), None)
    if character is None:
        return []
    most = _limit(limit)
    asked = _indexed_readings("kanji-index", character, unfiltered)[:most]
    entries = _load(
        list(dict.fromkeys(key for one in asked for key in _keys(one, False))),
        unfiltered,
    )
    found = []
    for reading in asked:
        for row in entries.get(key_of(reading), []):
            form = next((one for one in row.forms if character in form_key(one)), None)
            if form is not None and row.reading == reading:
                found.append(word_as(row, form))
    return sorted(_listed(found, block, allow), key=usual_place)[:most]


def kanji_of_word(word: Word) -> list[Kanji]:
    """The entries of the kanji a word is written with."""
    text = word.written if kanji_in(word.written) else word.forms[0] if word.forms else ""
    return [entry for one in kanji_in(text) if (entry := kanji_entry(one)) is not None]

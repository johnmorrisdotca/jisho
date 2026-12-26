"""Romaji into hiragana, so that a lookup can be asked in Latin letters.

Modified Hepburn (``shi``, ``cha``, ``n'``, macrons for long vowels), Kunrei (``si``, ``tya``) and the few sounds loan
words need. A macron can be read more than one way, so :func:`kana_from_romaji` gives every way.
"""

import re

from .text import normalize_text

_VOWELS = "aiueo"
# A macron is the vowel and then its lengthening, written here as a capital.
_MACRONS = str.maketrans(
    {mark: mark_of + mark_of.upper() for mark, mark_of in zip("āâīîūûēêōô", "aaiiuueeoo", strict=True)}
)
_LENGTHENED = {
    "A": ["あ", "ー"],
    "I": ["い", "ー"],
    "U": ["う", "ー"],
    "E": ["え", "ー"],
    "O": ["う", "お", "ー"],
}
_DOUBLES = "kgsztdhbpfjvr"
_MOST = 8
_ROMAJI = re.compile("[a-zāâīîūûēêōô'-]+")


def _table() -> dict[str, str]:
    rows = {
        "": "あいうえお",
        "k": "かきくけこ",
        "g": "がぎぐげご",
        "s": "さしすせそ",
        "z": "ざじずぜぞ",
        "t": "たちつてと",
        "d": "だぢづでど",
        "n": "なにぬねの",
        "h": "はひふへほ",
        "b": "ばびぶべぼ",
        "p": "ぱぴぷぺぽ",
        "m": "まみむめも",
        "r": "らりるれろ",
    }
    table = {consonant + vowel: kana[at] for consonant, kana in rows.items() for at, vowel in enumerate(_VOWELS)}
    small = {"a": "ゃ", "u": "ゅ", "o": "ょ", "e": "ぇ"}
    plain = "ky き gy ぎ ny に hy ひ by び py ぴ my み ry り sy し ty ち zy じ dy ぢ jy じ cy ち".split()
    for starts, vowels in ((plain, "auo"), ("sh し ch ち j じ".split(), "aueo")):
        for start, kana in zip(starts[::2], starts[1::2], strict=True):
            for vowel in vowels:
                table[start + vowel] = kana + small[vowel]
    more = (
        "ya や yu ゆ yo よ ye いぇ wa わ wo を wi うぃ we うぇ wu う shi し chi ち tsu つ fu ふ ji じ "
        "fa ふぁ fi ふぃ fe ふぇ fo ふぉ va ゔぁ vi ゔぃ vu ゔ ve ゔぇ vo ゔぉ tsa つぁ tsi つぃ tse つぇ tso つぉ "
        "thi てぃ thu てゅ dhi でぃ dhu でゅ dzu づ"
    ).split()
    table.update(zip(more[::2], more[1::2], strict=True))
    return table


_TABLE = _table()


def _sounds(romaji: str) -> list[list[str]] | None:
    letters = romaji.translate(_MACRONS)
    out: list[list[str]] = []
    at = 0
    while at < len(letters):
        here = letters[at]
        following = letters[at + 1 : at + 2]
        if here == "-":
            out.append(["ー"])
        elif here == "'":
            pass  # A separator, kept only to tell n' from na.
        elif here in _LENGTHENED:
            out.append(_LENGTHENED[here])
        else:
            if here in _DOUBLES and (following == here or (here == "t" and letters[at + 1 : at + 3] == "ch")):
                out.append(["っ"])
                at += 1
                continue
            length = next((size for size in (3, 2, 1) if letters[at : at + size] in _TABLE), None)
            if length is not None:
                out.append([_TABLE[letters[at : at + length]]])
                at += length
                continue
            if here == "n" and not (following and following in _VOWELS):
                after = letters[at + 2 : at + 3]
                out.append(["ん"])
                alone = following == "n" and not (after and after in _VOWELS) and after != "y"
                at += 2 if following == "'" or alone else 1
                continue
            if here == "m" and following and following in "bpm":
                out.append(["ん"])
            else:
                return None
        at += 1
    return out or None


def kana_from_romaji(text: str) -> list[str]:
    """Every way romaji can be read as kana, the likeliest first, at most eight. Empty if it is not romaji."""
    plain = normalize_text(text).lower().replace(" ", "").replace("’", "'").replace("ʼ", "'")
    parts = _sounds(plain) if _ROMAJI.fullmatch(plain) else None
    if parts is None:
        return []
    found = [""]
    for options in parts:
        found = [one + option for one in found for option in options][: 64 if len(options) > 1 else None]
    barred = "".join("ー" if "ー" in options else options[0] for options in parts)
    return list(dict.fromkeys([found[0], barred, *found]))[:_MOST]


def romaji_to_kana(text: str) -> str | None:
    """The likeliest kana for romaji, or ``None``."""
    return next(iter(kana_from_romaji(text)), None)

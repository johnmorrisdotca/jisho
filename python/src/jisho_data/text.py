"""The text a lookup is asked with, made plain."""

import re
import unicodedata
from functools import cache

from ._data import SPACE, character_class, need_text, units

_MAX = 100
_PLAIN = re.compile("[\u3041-\u3096\u30a1-\u30fa\u30fc\u3400-\u4dbf\u4e00-\u9fff々a-zA-Z0-9]+")
_INVISIBLE = re.compile(
    "[\x00-\x08\x0e-\x1f\x7f-\x9f\xad\u034f\u061c\u115f\u1160\u17b4\u17b5\u180b-\u180f\u200b-\u200f\u202a-\u202e"
    "\u2060-\u206f\u3164\ufe00-\ufe0f\ufeff\uffa0\ufff0-\ufffb\U000e0000-\U000e0fff]"
)
_JAPANESE = "[\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff々〆\U00020000-\U0003ffff]"
_SPACES = re.compile(f"[{SPACE}]+")
_SPACE_BY_JAPANESE = re.compile(f"[{SPACE}](?={_JAPANESE})|(?<={_JAPANESE})[{SPACE}]")
_DASH_AFTER_KANA = re.compile("(?<=[ぁ-ゖァ-ヺー])[-‐‑‒–—―─━－−](?=[ぁ-ゖァ-ヺー]|\\Z)")
_KANA = re.compile("[ぁ-ゖゝ-ゟァ-ヺ・-ヿ]+")
_KATAKANA = re.compile("[ァ-ヶ]")
_STOP_WORDS = frozenset(
    "a an and are as at be by for from in into is it of on one's oneself or someone someone's something somebody "
    "that the this to with".split()
)


def _plain_once(text: str) -> str:
    text = _INVISIBLE.sub("", unicodedata.normalize("NFKC", text))
    text = _SPACES.sub(" ", text).strip(SPACE)
    return _DASH_AFTER_KANA.sub("ー", _SPACE_BY_JAPANESE.sub("", text))


def normalize_text(text: str) -> str:
    """One spelling for what a person might type or paste in several.

    Full width and half width, composed and decomposed, a stray space or an invisible character. More than 100
    characters gives an empty string.
    """
    need_text("text", text)
    if units(text) > _MAX * 4:
        return ""
    if _PLAIN.fullmatch(text):
        return "" if len(text) > _MAX else text
    plain = text
    for _ in range(4):
        following = _plain_once(plain)
        if following == plain:
            break
        plain = following
    return "" if len(plain) > _MAX else plain


def fold_kana(text: str) -> str:
    """Katakana as hiragana."""
    need_text("text", text)
    return _KATAKANA.sub(lambda one: chr(ord(one[0]) - 0x60), text)


def form_key(text: str) -> str:
    return text if _PLAIN.fullmatch(text) else unicodedata.normalize("NFKC", text)


def reading_key(text: str) -> str:
    return fold_kana(form_key(text))


def is_kana(text: str) -> bool:
    return _KANA.fullmatch(text) is not None


def key_of(text: str) -> str:
    plain = normalize_text(text)
    return fold_kana(plain) if is_kana(plain) else plain


@cache
def _term() -> re.Pattern[str]:
    any_of = character_class("lettersAndNumbers")
    letter = character_class("letters")
    return re.compile(f"{any_of}+(?:'{letter}+)?")


def terms(text: str) -> list[str]:
    """The English terms of a meaning, in order, without the small words."""
    plain = unicodedata.normalize("NFKC", text).replace("’", "'").lower()
    return [term for term in _term().findall(plain) if term not in _STOP_WORDS]


_ASIDE = re.compile(r"\([^()]*\)")


def without_asides(gloss: str) -> str:
    text, before = gloss, None
    while before != text:
        before, text = text, _ASIDE.sub(" ", text)
    return text

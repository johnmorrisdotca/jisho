"""The data files, written from the JavaScript package's source. Each is read when first asked for."""

import json
import re
import zlib
from functools import cache, lru_cache
from importlib import resources
from typing import Any


def _text(name: str) -> str:
    packed = resources.files(__package__).joinpath("data").joinpath(f"{name}.z").read_bytes()
    return zlib.decompress(packed).decode("utf-8", "surrogatepass")


@cache
def read(name: str) -> Any:
    """The JSON data file of this name."""
    return json.loads(_text(name))


def key_order(key: str) -> bytes:
    """A key as JavaScript orders strings, by UTF-16 units."""
    return key.encode("utf-16-be", "surrogatepass")


@lru_cache(maxsize=64)
def piece(name: str, at: int, by_reading: bool = False) -> dict[str, list[str]]:
    """One piece of rows, each under its key. The last 64 pieces asked for are kept.

    The key is the text before the first tab; for rows by reading it is that reading as a lookup is asked.
    """
    from .text import reading_key

    index: dict[str, list[str]] = {}
    # The first line says whose work the rows are made from.
    for line in _text(f"{name}-{at}").split("\n")[1:]:
        key = line[: line.index("\t")]
        index.setdefault(reading_key(key) if by_reading else key, []).append(line)
    return index


@cache
def character_class(name: str, extra: str = "") -> str:
    """A regular expression class of the characters a JavaScript Unicode class matches."""
    ranges = read("tags")[name]
    inside = "".join(
        re.escape(chr(first)) if first == last else f"{re.escape(chr(first))}-{re.escape(chr(last))}"
        for first, last in ranges
    )
    return f"[{inside}{extra}]"


# What JavaScript counts as white space, which is not quite what str.strip() does.
SPACE = (
    "\t\n\v\f\r \xa0\u1680\u2000\u2001\u2002\u2003\u2004\u2005\u2006\u2007\u2008\u2009\u200a"
    "\u2028\u2029\u202f\u205f\u3000\ufeff"
)


def units(text: str) -> int:
    """The length of a string as JavaScript counts it."""
    return len(text.encode("utf-16-le", "surrogatepass")) // 2


def need_text(name: str, value: object) -> None:
    if not isinstance(value, str):
        raise TypeError(f"{name} must be a str, not {type(value).__name__}")


def need_int(name: str, value: object) -> None:
    if not isinstance(value, int):
        raise TypeError(f"{name} must be an int, not {type(value).__name__}")

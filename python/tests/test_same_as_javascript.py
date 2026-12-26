"""Every case written from the TypeScript version must be answered exactly the same here.

Write the cases first, from the repository root: node python/scripts/generate-cases.ts
"""

from __future__ import annotations

import gzip
import json
from collections.abc import Callable
from dataclasses import fields, is_dataclass
from pathlib import Path
from typing import Any

import pytest

import jisho_data as j

CASES = Path(__file__).parent / "cases"

if not CASES.is_dir():
    pytest.skip(
        "no cases: run node python/scripts/generate-cases.ts from the repository root",
        allow_module_level=True,
    )


def camel(name: str) -> str:
    first, *rest = name.split("_")
    return first + "".join(part.title() for part in rest)


def shape(value: Any) -> Any:
    """A result as the JavaScript package writes it as JSON, which leaves out what a word does not have."""
    if is_dataclass(value) and not isinstance(value, type):
        keep_none = isinstance(value, j.Kanji)
        return {
            camel(f.name): shape(getattr(value, f.name))
            for f in fields(value)
            if not f.name.startswith("_") and (keep_none or getattr(value, f.name) is not None)
        }
    if isinstance(value, (list, tuple)):
        return [shape(v) for v in value]
    return value


def sense(given: dict[str, Any]) -> j.Sense:
    return j.Sense(tuple(given["marks"]), tuple(given["tags"]), tuple(given["glosses"]))


def word(given: dict[str, Any]) -> j.Word:
    return j.Word(
        given["written"],
        given["reading"],
        tuple(given["forms"]),
        given["meaning"],
        tuple(sense(one) for one in given["senses"]),
        tuple(given["tags"]),
        given["kinds"],
        given["common"],
        given["rank"],
        tuple(given["priority"]),
        given.get("id"),
    )


def words(given: list[dict[str, Any]]) -> list[j.Word]:
    return [word(one) for one in given]


RUN: dict[str, Callable[..., Any]] = {
    "normalize_text": j.normalize_text,
    "fold_kana": j.fold_kana,
    "kana_from_romaji": j.kana_from_romaji,
    "romaji_to_kana": j.romaji_to_kana,
    "words_of": lambda text, romaji, mode, block, allow: j.words_of(
        text, romaji=romaji, mode=mode, block=block, allow=allow
    ),
    "find_by_meaning": lambda text, limit, mode, block, allow: j.find_by_meaning(
        text, limit=limit, mode=mode, block=block, allow=allow
    ),
    "words_with_kanji": lambda text, limit, mode, block, allow: j.words_with_kanji(
        text, limit=limit, mode=mode, block=block, allow=allow
    ),
    "without_marks": lambda given, marks: j.without_marks(words(given), marks),
    "has_marks": lambda given, marks: j.has_marks(word(given), marks),
    "without_words": lambda given, listed: j.without_words(words(given), listed),
    "only_words": lambda given, listed: j.only_words(words(given), listed),
    "commonest_first": lambda given: j.commonest_first(words(given)),
    "meaning_from": lambda given: j.meaning_from([sense(one) for one in given]),
    "kanji_of_word": lambda given: [one.kanji for one in j.kanji_of_word(word(given))],
    "priority_tags": j.priority_tags,
    "rank_of_tags": j.rank_of_tags,
    "search_kanji": lambda text: [one.kanji for one in j.search_kanji(text)],
    "kanji_in": j.kanji_in,
    "grade_of": j.grade_of,
    "level_of": j.level_of,
}


def test_every_function_has_cases() -> None:
    assert sorted(RUN) == sorted(path.name.removesuffix(".jsonl.gz") for path in CASES.glob("*.jsonl.gz"))


@pytest.mark.parametrize("name", RUN)
def test_same(name: str) -> None:
    with gzip.open(CASES / f"{name}.jsonl.gz", "rt", encoding="utf-8") as lines:
        cases = [json.loads(line) for line in lines.read().split("\n") if line]
    assert len({json.dumps(case["a"], sort_keys=True) for case in cases}) >= 1000
    wrong = []
    for case in cases:
        try:
            got = shape(RUN[name](*case["a"]))
        except ValueError:
            got = "error"
        if got != case["r"]:
            wrong.append((case["a"], case["r"], got))
    assert not wrong, f"{len(wrong)} of {len(cases)} differ, first: {wrong[0]}"


def test_the_kanji_tables_are_the_same() -> None:
    with gzip.open(CASES / "whole.json.gz", "rt", encoding="utf-8") as text:
        whole = json.load(text)
    assert j.release() == whole["release"]
    assert shape(j.kanji_table()) == whole["kanji"]
    assert {str(grade): j.kanji_of_grade(grade) for grade in j.SCHOOL_GRADES} == whole["grades"]
    assert {level: j.kanji_of_level(level) for level in j.JLPT_LEVELS} == whole["levels"]

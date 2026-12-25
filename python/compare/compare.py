"""Jisho beside jamdict on the same questions.

Needs: pip install jisho-data jamdict jamdict-data
"""

import importlib.metadata as metadata
import random
import subprocess
import sys
import time
from collections.abc import Callable

from jamdict import Jamdict

import jisho_data

jam = Jamdict()


def jam_forms(query: str) -> list[set[str]]:
    """The written forms and readings of each entry jamdict finds, in its order."""
    return [{form.text for form in [*entry.kanji_forms, *entry.kana_forms]} for entry in jam.lookup(query).entries]


def jisho_forms(words: list[jisho_data.Word]) -> list[set[str]]:
    return [{word.written, word.reading, *word.forms} for word in words]


def rate(function: Callable[[str], object], inputs: list[str]) -> int:
    """Calls a second."""
    start = time.perf_counter()
    for one in inputs:
        function(one)
    return int(round(len(inputs) / (time.perf_counter() - start), -1))


def first_answer(code: str) -> float:
    """Seconds from a cold start to the first answer, the quickest of five."""
    script = f"import time\nstart = time.perf_counter()\n{code}\nprint(time.perf_counter() - start)"
    return min(float(subprocess.check_output([sys.executable, "-c", script], text=True)) for _ in range(5))


def size(*names: str) -> int:
    """Installed megabytes of these distributions."""
    files = [path.locate() for name in names for path in metadata.files(name) or []]
    return round(sum(path.stat().st_size for path in files if path.is_file()) / 1e6)


source = random.Random(1)
with jam.jmdict.ctx() as context:
    entries = context.select("select count(*) from Entry")[0][0]
    written = [row[0] for row in context.select("select text from Kanji order by idseq")]
    sample = source.sample(written, 2000)
ours_found = sum(bool(jisho_data.words_of(word)) for word in sample)
theirs_found = sum(bool(jam.lookup(word).entries) for word in sample)
print("jamdict entries:", entries)
print(f"written forms from jamdict found: jisho {ours_found}, jamdict {theirs_found}, of {len(sample)}")

EVERYDAY = {
    "water": "水",
    "paper": "紙",
    "dog": "犬",
    "cat": "猫",
    "book": "本",
    "school": "学校",
    "fire": "火",
    "rain": "雨",
    "mountain": "山",
    "river": "川",
    "eat": "食べる",
    "drink": "飲む",
    "big": "大きい",
    "small": "小さい",
    "red": "赤い",
    "teacher": "先生",
    "friend": "友達",
    "car": "車",
    "tree": "木",
    "money": "お金",
}
for name, find in (
    ("jisho", lambda english: jisho_forms(jisho_data.find_by_meaning(english, limit=5))),
    ("jamdict", lambda english: jam_forms(english)[:5]),
):
    answers = [(word, find(english)) for english, word in EVERYDAY.items()]
    first = sum(bool(found) and word in found[0] for word, found in answers)
    five = sum(any(word in forms for forms in found) for word, found in answers)
    print(f"{name}: the usual word for {len(EVERYDAY)} English words is first {first} times, in the first five {five}")

print("jisho lookups a second:", rate(jisho_data.words_of, sample))
print("jamdict lookups a second:", rate(lambda word: jam.lookup(word).entries, sample))
print("jisho meaning searches a second:", rate(jisho_data.find_by_meaning, list(EVERYDAY) * 5))
print("jamdict meaning searches a second:", rate(lambda word: jam.lookup(word).entries, list(EVERYDAY)))
print("first jisho answer:", first_answer("import jisho_data\njisho_data.words_of('紙')"))
print("first jamdict answer:", first_answer("from jamdict import Jamdict\nJamdict().lookup('紙').entries"))
print("installed MB: jisho-data", size("jisho-data"))
print("installed MB: jamdict and its data", size("jamdict", "jamdict-data", "puchikarui", "chirptext"))

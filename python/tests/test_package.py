"""What the Python package does beyond matching the JavaScript one."""

import hashlib
import json
import random
import re
import zlib
from collections.abc import Callable
from fnmatch import fnmatch
from importlib import metadata, resources
from pathlib import Path

import pytest

import jisho_data as j


def test_a_lookup() -> None:
    assert j.words_of("かみ")[0].written == "紙"
    assert j.meaning_of("紙") == "paper"
    assert j.meaning_of("qqqq") is None
    assert [one.kanji for one in j.kanji_of_word(j.words_of("手紙")[0])] == ["手", "紙"]
    assert j.tags()[0].id == "adjective"


def test_an_unknown_mode_is_refused() -> None:
    with pytest.raises(ValueError):
        j.words_of("かみ", mode="all")  # type: ignore[arg-type]
    with pytest.raises(ValueError):
        j.find_by_meaning("paper", mode="all")  # type: ignore[arg-type]
    with pytest.raises(ValueError):
        j.words_with_kanji("紙", mode="all")  # type: ignore[arg-type]


def test_a_list_of_words_must_be_a_list() -> None:
    with pytest.raises(TypeError):
        j.words_of("かみ", block="紙")


def test_a_list_given_once_still_counts() -> None:
    once = (one for one in ["紙"])
    assert "紙" not in [word.written for word in j.words_of("かみ", block=once)]  # type: ignore[arg-type]


def test_marks_must_be_a_list() -> None:
    word = j.words_of("かみ")[0]
    with pytest.raises(TypeError):
        j.has_marks(word, "uk")
    with pytest.raises(TypeError):
        j.without_marks([word], "uk")
    with pytest.raises(TypeError):
        j.find_by_meaning("", block="紙")


def test_the_limit_is_held_between_one_and_twenty() -> None:
    assert len(j.find_by_meaning("water", limit=0)) == 1
    assert len(j.find_by_meaning("water", limit=100)) <= 20


def test_no_input_breaks_a_lookup() -> None:
    source = random.Random(1)
    letters = "abnst-'ōかカ紙 ．。%_\x00\U0001f600\ud800"
    for _ in range(1500):
        text = "".join(source.choices(letters, k=source.randrange(9)))
        j.words_of(text, romaji=True, mode="unfiltered")
        j.find_by_meaning(text)
        j.words_with_kanji(text)
        j.search_kanji(text)


def _data_fingerprint() -> str:
    """The data itself, without the notices."""
    data = {}
    for one in sorted((resources.files("jisho_data") / "data").iterdir(), key=lambda path: path.name):
        if not one.name.endswith(".z"):
            continue
        text = zlib.decompress(one.read_bytes()).decode("utf-8", "surrogatepass")
        # Without the notice: a field of the JSON files, the first line of the others.
        if text.startswith("{"):
            data[one.name] = json.loads(text)
            data[one.name].pop("notice")
        else:
            data[one.name] = text.split("\n", 1)[1]
    return hashlib.sha256(
        json.dumps(data, ensure_ascii=False, sort_keys=True).encode("utf-8", "surrogatepass")
    ).hexdigest()[:16]


def test_the_data_is_the_data_of_this_version() -> None:
    """Fails when the data has changed since this version was recorded, so that PyPI does not fall behind npm."""
    changelog = (Path(__file__).parents[1] / "CHANGELOG.md").read_text(encoding="utf-8")
    section = changelog.split(f"\n## {j.__version__}\n")[1].split("\n## ")[0]
    assert f"`{_data_fingerprint()}`" in section, (
        f"The data is not the data of {j.__version__}. Set a new version in python/pyproject.toml and "
        "python/src/jisho_data/__init__.py, add its section to python/CHANGELOG.md with the line "
        f"Data / データ: `{_data_fingerprint()}`, and after it is on main tag python-v<version>."
    )


def test_everything_the_notice_names_is_installed() -> None:
    distribution = "jisho-data"
    files = [str(one) for one in metadata.files(distribution) or []]
    (notice,) = [one for one in metadata.files(distribution) or [] if str(one).endswith("licenses/NOTICE.md")]
    text = notice.read_text(encoding="utf-8")
    beside = str(notice).removesuffix("NOTICE.md")
    for link in re.findall(r"\]\(([^)]+)\)", text):
        if not link.startswith("https://"):
            assert any(one.startswith(beside + link) for one in files), link
    for path in re.findall(r"`(jisho_data/[^`]+)`", text):
        assert any(fnmatch(one, path + "*") for one in files), path
    assert not re.findall(r"src/|dist/|scripts/|\.ts\b|demo|node ", text)


def test_no_data_notice_names_a_file_of_the_repository() -> None:
    for one in (resources.files("jisho_data") / "data").iterdir():
        if one.name.endswith((".json", ".z")):
            raw = one.read_bytes()
            text = (zlib.decompress(raw) if one.name.endswith(".z") else raw).decode("utf-8", "surrogatepass")
            notice = json.loads(text)["notice"] if text.startswith("{") else text.split("\n", 1)[0]
            assert notice and not re.findall(r"src/|scripts/|\.ts\b|\.github", notice), one.name


@pytest.mark.parametrize(
    "call",
    [
        lambda: j.words_of(None),
        lambda: j.words_of("かみ", block=5),
        lambda: j.find_by_meaning(5),
        lambda: j.find_by_meaning("paper", limit="3"),
        lambda: j.words_with_kanji(None),
        lambda: j.normalize_text(5),
        lambda: j.fold_kana(None),
        lambda: j.kana_from_romaji(5),
        lambda: j.kanji_entry(5),
        lambda: j.grade_of(None),
        lambda: j.kanji_of_grade("1"),
        lambda: j.kanji_in(None),
        lambda: j.search_kanji(5),
        lambda: j.rank_of_tags("ichi1"),
    ],
)
def test_a_wrong_type_is_a_type_error(call: Callable[[], object]) -> None:
    with pytest.raises(TypeError):
        call()


def test_a_grade_or_level_there_is_not_is_refused() -> None:
    with pytest.raises(ValueError):
        j.kanji_of_grade(7)
    with pytest.raises(ValueError):
        j.kanji_of_level("n5")

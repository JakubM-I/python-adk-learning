import re
import unittest

from app.config import MODULES_DIR
from app.models import ModuleProgress

MINI_CHECK_LINE = re.compile(r"^Mini-check\s*[—–-]\s*")
MINI_CHECK_ID = re.compile(r"^<!--\s*minicheck:\s*([a-z0-9][a-z0-9-]*)\s*-->$")


def mini_check_ids(markdown: str) -> tuple[list[str], list[int]]:
    """Zwraca identyfikatory mini-checków i numery linii mini-checków bez identyfikatora."""
    lines = markdown.split("\n")
    ids: list[str] = []
    missing: list[int] = []
    in_code = False

    for index, line in enumerate(lines):
        if line.startswith("```"):
            in_code = not in_code
            continue

        if in_code or not MINI_CHECK_LINE.match(line):
            continue

        previous = lines[index - 1].strip() if index > 0 else ""
        match = MINI_CHECK_ID.match(previous)

        if match:
            ids.append(match.group(1))
        else:
            missing.append(index + 1)

    return ids, missing


class MiniCheckContractTest(unittest.TestCase):
    def test_every_mini_check_has_unique_stable_id(self) -> None:
        module_files = sorted(MODULES_DIR.glob("*/module.md"))
        self.assertTrue(module_files)

        for path in module_files:
            with self.subTest(module=path.parent.name):
                ids, missing = mini_check_ids(path.read_text(encoding="utf-8"))
                self.assertEqual(missing, [], f"Mini-check bez <!-- minicheck: id --> w liniach {missing}")
                duplicates = sorted({item for item in ids if ids.count(item) > 1})
                self.assertEqual(duplicates, [], f"Powtórzone identyfikatory mini-checków: {duplicates}")

    def test_helper_detects_missing_id(self) -> None:
        ids, missing = mini_check_ids("Tekst\n\n<!-- minicheck: ok -->\nMini-check — a?\n\nMini-check — b?")
        self.assertEqual(ids, ["ok"])
        self.assertEqual(missing, [6])

    def test_progress_keeps_mini_check_question(self) -> None:
        progress = ModuleProgress.model_validate(
            {"mini_checks": {"range-and-bool": {"answer": "[2, 3, 4]", "question": "jaki będzie wynik?"}}}
        )
        self.assertEqual(progress.mini_checks["range-and-bool"].question, "jaki będzie wynik?")
        self.assertEqual(ModuleProgress().mini_checks, {})


if __name__ == "__main__":
    unittest.main()

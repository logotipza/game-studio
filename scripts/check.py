"""Repository checks. Run with Python 3.10+."""
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SECTIONS = ("Цель", "Критерии приёмки", "Шаги", "Проверки", "Продолжение")
PENDING = "Пока не запускались."


def validate_plan(text: str, template: bool = False) -> list[str]:
    errors = []
    header, *parts = re.split(r"^## (.+)$", text, flags=re.MULTILINE)
    if not re.match(r"^# \S", header):
        errors.append("Укажите название задачи")
    statuses = re.findall(r"^Статус: (.*)$", header, re.MULTILINE)
    if len(statuses) != 1 or statuses[0] not in ("В работе", "Заблокировано", "Готово"):
        errors.append("Укажите один допустимый статус")
    done = statuses == ["Готово"]
    if not template and re.search(r"^(?:# |[-] \[[ xX]\] )?<[^>\n]+>\s*$", text, re.M):
        errors.append("Замените подсказки шаблона")

    headings = parts[::2]
    sections = dict(zip(headings, parts[1::2]))
    for name in SECTIONS:
        body = sections.get(name, "").strip()
        if headings.count(name) != 1 or not body:
            errors.append(f"Нужен один заполненный раздел «{name}»")
        elif name in ("Критерии приёмки", "Шаги"):
            items = re.findall(r"^\s*[-*] \[([ xX])\] +\S", body, re.M)
            if not items:
                errors.append(f"Добавьте чек-лист в «{name}»")
        elif name == "Проверки" and done and PENDING in body:
            errors.append("Укажите результаты проверок")
    if done and re.search(r"^\s*[-*] \[ \]", text, re.M):
        errors.append("Остались открытые пункты")
    return errors


def main() -> int:
    errors = []
    plans = ROOT / "docs/plans"
    template = plans / "template.md"
    for path in (ROOT / "AGENTS.md", ROOT / "README.md", template):
        if not path.is_file() or not path.read_text(encoding="utf-8").strip():
            errors.append(f"{path.relative_to(ROOT)} отсутствует или пуст")
    files = sorted(plans.glob("*.md"))
    for path in files:
        for error in validate_plan(path.read_text(encoding="utf-8"), path == template):
            errors.append(f"{path.relative_to(ROOT)} — {error}")
    if errors:
        print("\n".join(errors), file=sys.stderr)
        return 1
    print(f"Инструкции и шаблон проверены. Планов — {len(files) - 1}.", flush=True)
    subprocess.run([sys.executable, "-B", "-m", "unittest", "discover",
                    "-s", "scripts", "-v"], cwd=ROOT, check=True)
    game = ROOT / "games" / "living-chess"
    for test in ("online.mjs", "classic.cjs", "camera.cjs", "combined.mjs", "tide.mjs"):
        extra = ["--release"] if test == "tide.mjs" else []
        subprocess.run(["node", "tests/" + test, *extra], cwd=game, check=True)
    subprocess.run(["node", "../tests/lang.cjs"], cwd=game / "public", check=True)
    subprocess.run(["sha256sum", "--quiet", "-c", "SHA256SUMS"], cwd=game, check=True)
    return 0


if __name__ == "__main__":
    sys.exit(main())

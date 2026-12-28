import unittest

from check import ROOT, validate_plan

PLAN = """# Повтор раунда
Статус: Готово
## Цель
Перезапуск раунда без перезагрузки.
## Критерии приёмки
- [x] Счёт сбрасывается.
## Шаги
- [x] Проверить второй раунд.
## Проверки
После раунда с 10 очками нажали «Заново». Счёт стал 0.
## Продолжение
Нет.
"""


class PlanTests(unittest.TestCase):
    def test_completed(self):
        self.assertEqual(validate_plan(PLAN), [])

    def test_open_tasks(self):
        for status in ("В работе", "Заблокировано"):
            plan = PLAN.replace("Готово", status).replace("[x]", "[ ]")
            self.assertEqual(validate_plan(plan), [])

    def test_incomplete(self):
        for old, new in (("[x]", "[ ]"), ("Готово", "Почти"),
                         ("## Цель", "## Идея"), ("Нет.", ""),
                         ("После", "Пока не запускались.")):
            with self.subTest(old=old):
                self.assertTrue(validate_plan(PLAN.replace(old, new)))

    def test_unedited_template_is_not_a_plan(self):
        template = (ROOT / "docs/plans/template.md").read_text(encoding="utf-8")
        self.assertTrue(validate_plan(template))

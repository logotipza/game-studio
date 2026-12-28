# Живые шахматы · Бездна

[Скачать игру для компьютера](builds/Living-Chess-64.zip) · [Модели Blender](docs/living-chess/64/Tide64.blend) · [12 ракурсов](docs/living-chess/64/angles.jpg)

Распакуйте оба HTML-файла в одну папку. Откройте Living-Chess-64.html в современном браузере с WebGL 2 для партии против компьютера или вдвоём. Кнопка «Фигуры и атаки» открывает Tide-Gallery-64.html. Выберите фигуру, поверните камеру, поставьте атаку на паузу и передвиньте ползунок.

![Бездна на игровой доске](docs/living-chess/64/board.jpg)

## Для разработки

Ветка main содержит исходную v25.1. Ветка skin/64-moon-abyss содержит все четыре оформления и основана на ней.
Все рабочие модели и текстуры находятся в games/living-chess/public. Доступ к чату или сервису генерации для запуска не требуется.

Из корня репозитория запустите
```sh
python3 -m http.server 8124 --directory games/living-chess/public
```
Откройте [меню](http://127.0.0.1:8124/?world=tide) или [демонстрацию атак](http://127.0.0.1:8124/tide.html). Для сетевой игры нужны оба сервиса из [инструкции VPS](games/living-chess/START-HERE.md).

## Харнесс Codex

[Инструкции](AGENTS.md) · [Шаблон плана](docs/plans/template.md) · [План скина](docs/plans/living-chess-64.md) · [Исследование](docs/research/game-studio.md)

Для каждой большой задачи создайте файл по шаблону в docs/plans. Статусы плана — «В работе», «Заблокировано» и «Готово». Перед завершением запустите из корня `python3 scripts/check.py` на Linux с Python 3.10+, Node.js 24 и sha256sum. Команда проверяет планы, тесты харнесса, логику игры, камеры, переводы, модели, анимации и контрольные суммы. Отдельно проверяйте визуальное качество в браузере.

## Пересборка скина

Из games/living-chess выполните следующие команды. Для генератора нужны NumPy и Pillow с WebP. Для редактируемой сцены использовался Blender 4.3.2.

```sh
python3 tools/generate_tide.py
blender -b --factory-startup --python-exit-code 1 -P tools/tide_blender.py -- ../../docs/living-chess/64/Tide64.blend
python3 tools/portable_game.py Living-Chess-64.html
python3 tools/portable_gallery.py public Tide-Gallery-64.html
zip -9 ../../builds/Living-Chess-64.zip Living-Chess-64.html Tide-Gallery-64.html
find START-HERE.md compose.yaml drizzle public tests tools vps worker -type f ! -name '*.pyc' -print0 | LC_ALL=C sort -z | xargs -0 sha256sum > SHA256SUMS
```

Генератор перезаписывает файлы в public/tide. Если правите сцену в Blender вручную, сохраняйте её под отдельным именем. Игра читает GLB. Для экспорта нового набора сохраните идентификаторы клипов и кость Tip.

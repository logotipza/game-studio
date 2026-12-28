"""Optional synthetic experiment. Needs Python Playwright and system Chromium."""
from shutil import which
from playwright.sync_api import sync_playwright

PAGE = """
<button id="hit">+1</button><button id="reset">Reset</button>
<output>0</output><canvas width="32" height="32"></canvas>
<script>
const label = document.querySelector('output');
const paint = document.querySelector('canvas').getContext('2d');
let score = 0;
function draw() {
  label.textContent = score;
  paint.fillStyle = score && !HIDDEN ? 'green' : 'black';
  paint.fillRect(0, 0, 32, 32);
}
document.querySelector('#hit').onclick = () => {score++; draw()};
document.querySelector('#reset').onclick = () => {if (!STUCK) score = 0; draw()};
draw();
</script>
"""


def run(browser, stuck, hidden):
    page = browser.new_page()
    errors = []
    page.on("pageerror", lambda exc: errors.append(str(exc)))
    page.set_content(PAGE.replace('STUCK', str(stuck).lower())
                     .replace('HIDDEN', str(hidden).lower()))
    score = page.locator('output')
    canvas = page.locator('canvas')
    states = [score.inner_text()]
    before = canvas.screenshot()
    page.click('#hit')
    states.append(score.inner_text())
    changed = before != canvas.screenshot()
    page.click('#reset')
    states.append(score.inner_text())
    page.close()
    return not errors, states == ['0', '1', '0'], changed


with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=which('chromium'))
    print('Chromium', browser.version, ' | no errors, score correct, canvas changed')
    for name, stuck, hidden in [('control', False, False), ('reset broken', True, False),
                                ('image frozen', False, True), ('both', True, True)]:
        result = run(browser, stuck, hidden)
        print(name, result)
        if result != (True, not stuck, not hidden):
            raise RuntimeError(f'Unexpected result for {name}')
    browser.close()

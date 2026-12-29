// Keep the original fragment URLs useful even when their topics are filtered out.
const filters = document.querySelector('#map-note');
const entries = [...document.querySelectorAll('[data-topic]')];
const projects = [...document.querySelectorAll('.panels article')];
const choices = [...document.querySelectorAll('.showcase nav a')];

function filterBy(button) {
  for (const item of filters.children) item.setAttribute('aria-pressed', item === button);
  for (const entry of entries) {
    entry.hidden = button !== filters.firstElementChild && entry.dataset.topic !== button.textContent;
  }
}

if (filters) {
  filters.hidden = false;
  for (const button of filters.children) button.onclick = () => filterBy(button);
}

function displayProject(selected) {
  projects.forEach((item, i) => {
    item.hidden = item !== selected;
    if (item === selected) choices[i].setAttribute('aria-current', 'true');
    else choices[i].removeAttribute('aria-current');
  });
}

function followFragment() {
  const target = document.getElementById(location.hash.slice(1));
  if (target?.parentElement?.classList.contains("legacy")) {
    const url = new URL(target.parentElement.querySelector("a").href);
    url.hash = target.id;
    location.replace(url.href);
    return;
  }
  const entry = target?.closest('details');
  if (entry) {
    if (entry.hidden) filterBy(filters.firstElementChild);
    entry.open = true;
    entry.scrollIntoView({block: 'start'});
  }
  if (projects.length) displayProject(projects.includes(target) ? target : projects[0]);
}

choices.forEach((link, i) => {
  link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
    event.preventDefault();
    if (location.hash !== link.hash) history.pushState(null, '', link.hash);
    displayProject(projects[i]);
  });
});
window.addEventListener('hashchange', followFragment);
window.addEventListener('popstate', followFragment);
if (filters) {
  document.addEventListener('click', event => {
    const link = event.target.closest('a[href^="#"]');
    if (link && link.hash === location.hash) followFragment();
  });
}
followFragment();

// Render directly from the accessible static table so the two views stay in sync.
const lab = document.querySelector('.lab');
if (lab) {
  const scenario = lab.querySelector('#scenario');
  const model = lab.querySelector('#model');
  const records = [...document.querySelectorAll('.dataset tbody tr')].map(row => {
    const [task, repo, name, grep, lsp, delta, scoreA, scoreB] =
      [...row.cells].map(cell => cell.textContent);
    return {key: task + ' · ' + repo, name, repo, grep, lsp, delta, scoreA, scoreB,
      locate: task === 'Locate files', runs: row.dataset.n};
  });
  function render() {
    const row = records.find(r => r.key === scenario.value && r.name === model.value);
    const {locate, grep, lsp, delta, scoreA, scoreB, repo, runs} = row;
    const language = repo === 'requests' ? 'Python' : 'TypeScript';
    const task = locate ? 'Identify files to change when the issue names a symbol.' :
      'List every call site of a given function.';
    const limit = language === 'TypeScript' ? ' Only Opus was tested here.' : '';
    lab.querySelector('#scope').textContent = task + ' ' + language + ' · ' + runs + ' runs per tool.' + limit;
    lab.querySelector('.verdict b').textContent = delta.replace('-', '−');
    lab.querySelector('.verdict span').textContent = 'tokens with LSP vs. grep';
    lab.querySelector('.units').textContent = locate ? 'Mean tokens per successful run' : 'Mean tokens per run';
    const values = [grep,lsp].map(value => Number(value.replaceAll(',', '')));
    lab.querySelectorAll('.meter').forEach((meter,i) => {
      meter.querySelector('i').style.width = 100 * values[i] / Math.max(...values) + '%';
      meter.querySelector('b').textContent = [grep,lsp][i];
    });
    lab.querySelector('.quality').textContent =
      (locate ? 'Successful runs' : 'Mean F1') + '  ·  grep ' + scoreA + '  ·  LSP ' + scoreB;
  }
  function changeTask() {
    const previous = model.value;
    const options = records.filter(r => r.key === scenario.value);
    model.replaceChildren(...options.map(r => new Option(r.name,r.name)));
    if (options.some(r => r.name === previous)) model.value = previous;
    model.disabled = options.length === 1;
    render();
  }
  scenario.addEventListener('change', changeTask);
  model.addEventListener('change', render);
  changeTask();
  lab.hidden = false;
  document.querySelector('.dataset').open = false;
}

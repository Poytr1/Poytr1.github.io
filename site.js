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

const cycle = document.querySelector('figcaption button');
if (cycle) {
  const frame = document.querySelector('.print');
  const titles = ['Pop print', 'Blue pencil', 'Pen and ink'];
  let current = 0;
  cycle.hidden = false;
  cycle.addEventListener('click', () => {
    current = (current + 1) % titles.length;
    frame.classList.toggle('pop', current === 0);
    frame.firstElementChild.hidden = current === 2;
    frame.lastElementChild.hidden = current !== 2;
    document.querySelector('figcaption span').textContent =
      'Fig. ' + (current + 1) + ' \u00a0 ' + titles[current];
  });
}

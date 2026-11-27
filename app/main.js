// Router and controls for Nusantara Data. Hash routes, one page per section:
//   #/                       home
//   #/population  #/economy  #/employment  #/prices  #/health  #/education
//   #/trade  #/provinces  #/province/<slug>  #/trends  #/search?q=...  #/sources
//
// State lives here, not in the views: the year on the economy page, the
// province table's sort and filter, the trends indicator, and the search
// query. Every control writes state and re-renders, so each one does what
// it says. window.__shotReady is false while a page renders and true once
// it is on screen, so a screenshot script knows when to capture.

import {
  homeView, populationView, economyView, employmentView, pricesView,
  healthView, educationView, tradeView, provincesView, provinceView,
  trendsView, searchView, sourcesView, notFound,
} from './views.js';

const app = document.getElementById('app');
const state = { year: 2024, provSort: 'pop', provQ: '', trend: 'gdpGrowth' };

function route() {
  const hash = location.hash || '#/';
  const [path, query] = hash.slice(2).split('?');
  const params = new URLSearchParams(query || '');
  const parts = path.split('/').filter(Boolean);
  return { parts, params };
}

function render() {
  window.__shotReady = false;
  const { parts, params } = route();
  const [page, arg] = parts;
  let html;
  let title = 'Nusantara Data — Indonesia in numbers';
  switch (page) {
    case undefined:
      html = homeView();
      break;
    case 'population':
      html = populationView();
      title = 'Population | Nusantara Data';
      break;
    case 'economy':
      html = economyView(state.year);
      title = 'Economy | Nusantara Data';
      break;
    case 'employment':
      html = employmentView();
      title = 'Employment | Nusantara Data';
      break;
    case 'prices':
      html = pricesView();
      title = 'Prices | Nusantara Data';
      break;
    case 'health':
      html = healthView();
      title = 'Health | Nusantara Data';
      break;
    case 'education':
      html = educationView();
      title = 'Education | Nusantara Data';
      break;
    case 'trade':
      html = tradeView();
      title = 'Trade | Nusantara Data';
      break;
    case 'provinces':
      html = provincesView({ sort: state.provSort, q: state.provQ });
      title = 'Provinces | Nusantara Data';
      break;
    case 'province':
      html = provinceView(arg || '');
      title = 'Province | Nusantara Data';
      break;
    case 'trends':
      html = trendsView(state.trend);
      title = 'Trends | Nusantara Data';
      break;
    case 'search':
      html = searchView(params.get('q') || '');
      title = 'Search | Nusantara Data';
      break;
    case 'sources':
      html = sourcesView();
      title = 'Sources and methods | Nusantara Data';
      break;
    default:
      html = notFound();
      title = 'Not found | Nusantara Data';
  }
  document.title = title;
  app.innerHTML = html;
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

// One delegated listener for every control on every page.
document.addEventListener('change', (event) => {
  const el = event.target;
  const action = el.dataset.action;
  if (!action) return;
  if (action === 'year') {
    state.year = Number(el.value);
    render();
  } else if (action === 'prov-sort') {
    state.provSort = el.value;
    render();
    const sel = document.getElementById('prov-sort');
    if (sel) sel.focus();
  } else if (action === 'trend-indicator') {
    state.trend = el.value;
    render();
  }
});

document.addEventListener('input', (event) => {
  const el = event.target;
  if (el.dataset.action === 'prov-search') {
    state.provQ = el.value;
    render();
    const input = document.getElementById('prov-search');
    if (input) {
      input.focus();
      input.setSelectionRange(input.value.length, input.value.length);
    }
  }
});

document.addEventListener('submit', (event) => {
  const form = event.target;
  if (form.dataset.action === 'search-form') {
    event.preventDefault();
    const q = form.querySelector('#search-input').value.trim();
    location.hash = `#/search?q=${encodeURIComponent(q)}`;
  }
});

document.getElementById('site-search').addEventListener('submit', (event) => {
  event.preventDefault();
  const q = document.getElementById('site-search-input').value.trim();
  location.hash = `#/search?q=${encodeURIComponent(q)}`;
});

window.addEventListener('hashchange', render);
render();

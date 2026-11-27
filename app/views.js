// HTML for every page, built from the figures in data.js. Every value is
// escaped before it goes into the page. Views are pure functions of
// (data, state) — the router in main.js owns the state.

import { HEADLINE, SERIES, SECTORS, POPULATION_HISTORY, PROVINCES, TRADE, TRADE_GOODS, RELEASES, SOURCES, SEARCH_INDEX, SITE } from './data.js';
import { barChart, lineChart, donutChart, hbarChart } from './charts.js';

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
const fmt = (n, dp = 1) => Number(n).toLocaleString('en-US', { minimumFractionDigits: dp, maximumFractionDigits: dp });

function src(source, year) {
  return `<p class="source">Source: ${esc(source)}, ${esc(year)}</p>`;
}

function statCard(item) {
  return `<article class="stat"><p class="stat-value">${esc(item.value)}</p><p class="stat-label">${esc(item.label)}</p><p class="stat-sub">${esc(item.sub)} · ${esc(item.source)}, ${esc(item.year)}</p></article>`;
}

function topicCard(route, title, blurb) {
  return `<a class="topic" href="${route}"><strong>${esc(title)}</strong><span>${esc(blurb)}</span></a>`;
}

function yearOptions(selected) {
  return SERIES.gdpGrowth.years.map((y) => `<option value="${y}"${y === selected ? ' selected' : ''}>${y}</option>`).join('');
}

export function homeView() {
  const topProvinces = [...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, 8);
  return `
<h1>${esc(SITE.country)} in numbers</h1>
<p class="lede">The figures people look up most — population, the economy, jobs, prices, health, education and trade — each with its source and year.</p>
<section class="stats" aria-label="Headline indicators">
${HEADLINE.map(statCard).join('')}
</section>
<section class="grid-2">
  <article class="card">
    <h2><a href="#/economy">GDP growth, 2015–2024</a></h2>
    ${lineChart({ years: SERIES.gdpGrowth.years, values: SERIES.gdpGrowth.values, unit: '%', dp: 2 })}
    <p>The economy grew 5.03% in 2024, the same steady pace as 2023, after the 2020 contraction of 2.07%.</p>
    ${src('BPS', '2015–2024')}
  </article>
  <article class="card">
    <h2><a href="#/provinces">Where Indonesians live</a></h2>
    ${hbarChart({ rows: topProvinces.map((p) => ({ label: p.name, value: p.pop })), unit: 'million' })}
    <p>Java holds about 54% of the population on 7% of the land. West Java alone has 49.9 million people.</p>
    ${src('BPS', '2024')}
  </article>
</section>
<section>
  <h2>Browse by topic</h2>
  <div class="topics">
    ${topicCard('#/population', 'Population', '283.5 million people, age structure and where they live')}
    ${topicCard('#/economy', 'Economy', 'GDP, growth, sectors and GDP per capita')}
    ${topicCard('#/employment', 'Employment', 'Jobs, unemployment and wages')}
    ${topicCard('#/prices', 'Prices', 'Inflation, the consumer price index and the rupiah')}
    ${topicCard('#/health', 'Health', 'Life expectancy, mortality and stunting')}
    ${topicCard('#/education', 'Education', 'Literacy, schooling and enrolment')}
    ${topicCard('#/trade', 'Trade', 'Exports, imports and the trade balance')}
    ${topicCard('#/trends', 'Trends', 'Every key indicator, year by year since 2015')}
  </div>
</section>
<section>
  <h2>Latest releases</h2>
  <ul class="releases">
    ${RELEASES.map((r) => `<li><time>${esc(r.date)}</time><a href="${r.link}">${esc(r.title)}</a><span>${esc(r.detail)}</span></li>`).join('')}
  </ul>
</section>`;
}

export function populationView() {
  const total = PROVINCES.reduce((s, p) => s + p.pop, 0);
  const java = PROVINCES.filter((p) => ['West Java', 'East Java', 'Central Java', 'Banten', 'Jakarta', 'Yogyakarta'].includes(p.name)).reduce((s, p) => s + p.pop, 0);
  return `
<p class="crumb"><a href="#/">&larr; Home</a></p>
<h1>Population</h1>
<p class="lede">283.5 million people, growing about 1% a year — the world's fourth-largest population.</p>
<section class="stats">
  ${statCard({ label: 'Population', value: '283.5 million', sub: 'Mid-year estimate', source: 'BPS', year: 2024 })}
  ${statCard({ label: 'Growth', value: '0.97% a year', sub: 'Annual growth rate', source: 'BPS', year: 2024 })}
  ${statCard({ label: 'Median age', value: 'about 30 years', sub: 'Half the population younger', source: 'UN', year: 2024 })}
  ${statCard({ label: 'Urban', value: '59%', sub: 'Living in towns and cities', source: 'World Bank', year: 2024 })}
</section>
<section class="grid-2">
  <article class="card">
    <h2>Population over time</h2>
    ${barChart({ labels: POPULATION_HISTORY.map((d) => String(d.year)), values: POPULATION_HISTORY.map((d) => d.pop), unit: 'million' })}
    <p>Censuses in 2000, 2010 and 2020, then the 2024 mid-year estimate.</p>
    ${src('BPS', '2000–2024')}
  </article>
  <article class="card">
    <h2>Age structure</h2>
    <table class="data-table"><thead><tr><th>Age group</th><th>Share</th><th>About</th></tr></thead><tbody>
      <tr><td>0–14 years</td><td>24.6%</td><td>Children</td></tr>
      <tr><td>15–64 years</td><td>68.8%</td><td>Working age</td></tr>
      <tr><td>65 years and over</td><td>6.6%</td><td>Older people</td></tr>
    </tbody></table>
    <p>Indonesia is still young: for every 100 people of working age there are about 45 dependants.</p>
    ${src('BPS', '2024 (rounded)')}
  </article>
</section>
<section class="card">
  <h2>Density</h2>
  <p>On average 149 people live on each square kilometre — but the average hides the real story. Java's density is over 1,100 per km², while Papua's is about 13. Java holds ${fmt((java / total) * 100, 0)}% of the population on 7% of the land.</p>
  <p><a href="#/provinces">See all 38 provinces &rarr;</a></p>
  ${src('BPS', '2024')}
</section>`;
}

export function economyView(year) {
  const i = SERIES.gdpGrowth.years.indexOf(year);
  const g = SERIES.gdpGrowth.values[i];
  const inf = SERIES.inflation.values[i];
  const pc = SERIES.gdpPerCapita.values[i];
  const un = SERIES.unemployment.values[i];
  const pv = SERIES.poverty.values[i];
  return `
<p class="crumb"><a href="#/">&larr; Home</a></p>
<h1>Economy</h1>
<p class="lede">The largest economy in Southeast Asia, worth Rp 22,139 trillion in 2024.</p>
<label class="control">Year in review
  <select id="year-select" data-action="year">${yearOptions(year)}</select>
</label>
<section class="stats">
  ${statCard({ label: 'GDP growth', value: `${fmt(g, 2)}%`, sub: `Growth in ${year}`, source: 'BPS', year: String(year) })}
  ${statCard({ label: 'Inflation', value: `${fmt(inf, 2)}%`, sub: `December ${year}, year on year`, source: 'BPS', year: String(year) })}
  ${statCard({ label: 'GDP per capita', value: `Rp ${fmt(pc, 1)} million`, sub: `Current prices, ${year}`, source: 'BPS', year: String(year) })}
  ${statCard({ label: 'Poverty rate', value: `${fmt(pv, 2)}%`, sub: `Share of population, ${year}`, source: 'BPS', year: String(year) })}
</section>
<section class="grid-2">
  <article class="card">
    <h2>GDP growth, 2015–2024</h2>
    ${lineChart({ years: SERIES.gdpGrowth.years, values: SERIES.gdpGrowth.values, unit: '%', dp: 2 })}
    <p>The 2020 contraction of 2.07% was the first in two decades; growth returned to about 5% a year from 2022.</p>
    ${src('BPS', '2015–2024')}
  </article>
  <article class="card">
    <h2>What the economy is made of</h2>
    ${donutChart({ parts: SECTORS })}
    <p>Manufacturing is the single largest sector at 18.7% of GDP, ahead of trade at 12.9% and agriculture at 12.5%.</p>
    ${src('BPS', '2024')}
  </article>
</section>
<p>Unemployment in ${year} was ${fmt(un, 2)}% (August). <a href="#/trends">Compare every year since 2015 &rarr;</a></p>`;
}

export function employmentView() {
  return `
<p class="crumb"><a href="#/">&larr; Home</a></p>
<h1>Employment</h1>
<p class="lede">152.1 million people in the labour force; 144.6 million of them in work.</p>
<section class="stats">
  ${statCard({ label: 'Labour force', value: '152.1 million', sub: 'People working or looking for work', source: 'BPS', year: 'Aug 2024' })}
  ${statCard({ label: 'Employed', value: '144.6 million', sub: 'People in work', source: 'BPS', year: 'Aug 2024' })}
  ${statCard({ label: 'Unemployment', value: '4.91%', sub: 'Open unemployment rate', source: 'BPS', year: 'Aug 2024' })}
  ${statCard({ label: 'Informal work', value: 'about 58%', sub: 'Share of the employed', source: 'BPS', year: 'Aug 2024' })}
</section>
<section class="grid-2">
  <article class="card">
    <h2>Unemployment, 2015–2024</h2>
    ${lineChart({ years: SERIES.unemployment.years, values: SERIES.unemployment.values, unit: '%', dp: 2 })}
    <p>Unemployment spiked to 7.07% in 2020 and has fallen every year since, reaching 4.91% in August 2024 — the lowest in the series.</p>
    ${src('BPS', '2015–2024 (August)')}
  </article>
  <article class="card">
    <h2>What workers earn</h2>
    <table class="data-table"><thead><tr><th>Measure</th><th>Figure</th><th>Source</th></tr></thead><tbody>
      <tr><td>Average monthly wage</td><td>Rp 3.27 million</td><td>BPS, Aug 2024</td></tr>
      <tr><td>Youth unemployment (15–24)</td><td>16.9%</td><td>BPS, Aug 2024</td></tr>
      <tr><td>Informal workers</td><td>about 58% of the employed</td><td>BPS, Aug 2024</td></tr>
      <tr><td>Labour-force participation</td><td>70.6%</td><td>BPS, Aug 2024</td></tr>
    </tbody></table>
    <p>Young people face the toughest job market: nearly one in six 15–24 year-olds looking for work cannot find it.</p>
  </article>
</section>`;
}

export function pricesView() {
  return `
<p class="crumb"><a href="#/">&larr; Home</a></p>
<h1>Prices</h1>
<p class="lede">Inflation ended 2024 at 1.57% — the lowest December reading in the series.</p>
<section class="stats">
  ${statCard({ label: 'Inflation', value: '1.57%', sub: 'December 2024, year on year', source: 'BPS', year: 2024 })}
  ${statCard({ label: 'Consumer price index', value: '106.80', sub: 'December 2024, 2022 = 100', source: 'BPS', year: 2024 })}
  ${statCard({ label: 'Exchange rate', value: 'about Rp 15,900', sub: 'Per US dollar, 2024 average', source: 'Bank Indonesia', year: 2024 })}
  ${statCard({ label: 'Highest inflation', value: '5.51%', sub: 'In 2022, after fuel prices rose', source: 'BPS', year: 2022 })}
</section>
<section class="grid-2">
  <article class="card">
    <h2>Inflation, 2015–2024</h2>
    ${lineChart({ years: SERIES.inflation.years, values: SERIES.inflation.values, unit: '%', dp: 2 })}
    <p>Inflation jumped to 5.51% in 2022 when subsidised fuel prices were raised, then fell back to 2.61% in 2023 and 1.57% in 2024.</p>
    ${src('BPS', '2015–2024 (December)')}
  </article>
  <article class="card">
    <h2>What moves prices</h2>
    <p>The consumer price index tracks the cost of a basket of goods and services — food, housing, transport, clothing, health and education. Food is the largest single group, so rice, cooking oil and chilli prices move the headline more than anything else.</p>
    <p>The rupiah averaged about Rp 15,900 per US dollar in 2024, weaker than the Rp 15,200 average of 2023, which raises the cost of imported goods.</p>
    ${src('BPS and Bank Indonesia', '2024')}
  </article>
</section>`;
}

export function healthView() {
  return `
<p class="crumb"><a href="#/">&larr; Home</a></p>
<h1>Health</h1>
<p class="lede">People live longer than ever — 73.6 years on average — but child nutrition remains the biggest challenge.</p>
<section class="stats">
  ${statCard({ label: 'Life expectancy', value: '73.6 years', sub: 'At birth', source: 'BPS', year: 2024 })}
  ${statCard({ label: 'Infant mortality', value: '16 per 1,000', sub: 'Deaths before age one', source: 'UN IGME', year: 2023 })}
  ${statCard({ label: 'Child stunting', value: '19.8%', sub: 'Children under five', source: 'SSGI', year: 2024 })}
  ${statCard({ label: 'Maternal mortality', value: '173 per 100,000', sub: 'Deaths per live birth', source: 'UN MMEIG', year: 2020 })}
</section>
<section class="grid-2">
  <article class="card">
    <h2>Health spending and care</h2>
    <table class="data-table"><thead><tr><th>Measure</th><th>Figure</th><th>Source</th></tr></thead><tbody>
      <tr><td>Health spending</td><td>3.6% of GDP</td><td>World Bank, 2021</td></tr>
      <tr><td>Doctors</td><td>0.7 per 1,000 people</td><td>World Bank, 2022</td></tr>
      <tr><td>Hospital beds</td><td>1.0 per 1,000 people</td><td>World Bank, 2019</td></tr>
      <tr><td>Life expectancy, 2015</td><td>71.3 years</td><td>BPS, 2015</td></tr>
    </tbody></table>
    <p>Life expectancy has risen by more than two years since 2015, from 71.3 to 73.6 years.</p>
  </article>
  <article class="card">
    <h2>Stunting: the long fight</h2>
    <p>One in five children under five — 19.8% — is stunted, down from 21.5% in 2023 and 24.4% in 2021. Stunting in early childhood limits growth, learning and adult earnings, which is why the government tracks it every year in the national nutrition survey.</p>
    ${src('SSGI', '2021–2024')}
  </article>
</section>`;
}

export function educationView() {
  return `
<p class="crumb"><a href="#/">&larr; Home</a></p>
<h1>Education</h1>
<p class="lede">Almost everyone can read and write; the average Indonesian now spends nine years in school.</p>
<section class="stats">
  ${statCard({ label: 'Literacy', value: '96.7%', sub: 'People aged 15 and over', source: 'BPS', year: 2023 })}
  ${statCard({ label: 'Mean years of schooling', value: '9.0 years', sub: 'People aged 25 and over', source: 'BPS', year: 2024 })}
  ${statCard({ label: 'Expected years of schooling', value: '13.2 years', sub: 'A child starting school today', source: 'BPS', year: 2024 })}
  ${statCard({ label: 'Tertiary enrolment', value: '36%', sub: 'Gross enrolment ratio', source: 'World Bank', year: 2022 })}
</section>
<section class="grid-2">
  <article class="card">
    <h2>Schooling is getting longer</h2>
    <table class="data-table"><thead><tr><th>Measure</th><th>2015</th><th>2024</th></tr></thead><tbody>
      <tr><td>Mean years of schooling</td><td>7.9 years</td><td>9.0 years</td></tr>
      <tr><td>Expected years of schooling</td><td>12.6 years</td><td>13.2 years</td></tr>
    </tbody></table>
    <p>Each generation stays in school about a year longer than the one before it.</p>
    ${src('BPS', '2015 and 2024')}
  </article>
  <article class="card">
    <h2>Who goes to school</h2>
    <p>Primary school is near-universal: about 98% of children of primary age are enrolled. Enrolment falls at each higher level — junior secondary, senior secondary, then university, where about 36% of young people enrol.</p>
    ${src('BPS and World Bank', '2022–2024')}
  </article>
</section>`;
}

export function tradeView() {
  return `
<p class="crumb"><a href="#/">&larr; Home</a></p>
<h1>Trade</h1>
<p class="lede">Indonesia sold US$ 264.7 billion abroad in 2024 and bought US$ 233.7 billion — a surplus of US$ 31.0 billion.</p>
<section class="stats">
  ${TRADE.slice(0, 3).map((t) => statCard({ label: t.label, value: t.value, sub: 'Full year', source: t.source, year: String(t.year) })).join('')}
  ${statCard({ label: 'Export markets', value: 'China, US, Japan', sub: 'The three largest buyers', source: 'BPS', year: 2024 })}
</section>
<section class="grid-2">
  <article class="card">
    <h2>Where exports go</h2>
    <table class="data-table"><thead><tr><th>Market</th><th>Exports</th></tr></thead><tbody>
      ${TRADE.slice(3).map((t) => `<tr><td>${esc(t.label.replace('Largest export market', 'China').replace('Second export market', 'United States').replace('Third export market', 'Japan'))}</td><td>${esc(t.value)}</td></tr>`).join('')}
    </tbody></table>
    ${src('BPS', '2024 (rounded)')}
  </article>
  <article class="card">
    <h2>What Indonesia sells</h2>
    <ul class="goods">${TRADE_GOODS.map((g) => `<li>${esc(g)}</li>`).join('')}</ul>
    <p>Coal and palm oil lead the list, but nickel products have climbed fast as smelters turn ore into battery-grade metal at home.</p>
    ${src('BPS', '2024')}
  </article>
</section>`;
}

export function provincesView(state) {
  const q = (state.q || '').toLowerCase();
  let rows = PROVINCES.map((p) => ({ ...p, density: (p.pop / p.area) * 1000 }));
  if (q) rows = rows.filter((p) => p.name.toLowerCase().includes(q) || p.capital.toLowerCase().includes(q));
  const sorts = {
    pop: (a, b) => b.pop - a.pop,
    name: (a, b) => a.name.localeCompare(b.name),
    area: (a, b) => b.area - a.area,
    density: (a, b) => b.density - a.density,
  };
  rows.sort(sorts[state.sort] || sorts.pop);
  return `
<p class="crumb"><a href="#/">&larr; Home</a></p>
<h1>Provinces</h1>
<p class="lede">All 38 provinces — population, land area and density, from West Java's 49.9 million people to North Kalimantan's 0.7 million.</p>
<div class="controls">
  <label>Search <input id="prov-search" type="search" placeholder="Province or capital…" value="${esc(state.q || '')}" data-action="prov-search"></label>
  <label>Sort by
    <select id="prov-sort" data-action="prov-sort">
      <option value="pop"${state.sort === 'pop' ? ' selected' : ''}>Population (largest first)</option>
      <option value="name"${state.sort === 'name' ? ' selected' : ''}>Name (A–Z)</option>
      <option value="area"${state.sort === 'area' ? ' selected' : ''}>Area (largest first)</option>
      <option value="density"${state.sort === 'density' ? ' selected' : ''}>Density (highest first)</option>
    </select>
  </label>
</div>
<p class="count">${rows.length} of 38 provinces shown</p>
<table class="data-table"><thead><tr><th>Province</th><th>Capital</th><th>Population (million)</th><th>Area (thousand km²)</th><th>Density (per km²)</th></tr></thead><tbody>
${rows.map((p) => `<tr><td><a href="#/province/${encodeURIComponent(p.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'))}">${esc(p.name)}</a></td><td>${esc(p.capital)}</td><td>${fmt(p.pop)}</td><td>${fmt(p.area, 0)}</td><td>${fmt(p.density, 0)}</td></tr>`).join('')}
</tbody></table>
${rows.length === 0 ? '<p>No province matches that search.</p>' : ''}
${src('BPS', '2024 (figures rounded; density computed from them)')}`;
}

export function provinceView(slug) {
  const p = PROVINCES.find((x) => x.name.toLowerCase().replace(/[^a-z0-9]+/g, '-') === slug);
  if (!p) return notFound();
  const density = (p.pop / p.area) * 1000;
  const total = PROVINCES.reduce((s, x) => s + x.pop, 0);
  const share = (p.pop / total) * 100;
  const national = (total / PROVINCES.reduce((s, x) => s + x.area, 0)) * 1000;
  return `
<p class="crumb"><a href="#/">&larr; Home</a> · <a href="#/provinces">Provinces</a></p>
<h1>${esc(p.name)}</h1>
<p class="lede">Capital: ${esc(p.capital)}.</p>
<section class="stats">
  ${statCard({ label: 'Population', value: `${fmt(p.pop)} million`, sub: 'Mid-year estimate', source: 'BPS', year: 2024 })}
  ${statCard({ label: 'Share of Indonesia', value: `${fmt(share, 1)}%`, sub: 'Of 283.5 million people', source: 'BPS', year: 2024 })}
  ${statCard({ label: 'Land area', value: `${fmt(p.area, 0)} thousand km²`, sub: 'Land area', source: 'BPS', year: 2024 })}
  ${statCard({ label: 'Density', value: `${fmt(density, 0)} per km²`, sub: `National average: ${fmt(national, 0)} per km²`, source: 'BPS', year: 2024 })}
</section>
<p>${esc(p.name)} is ${density > national ? 'denser' : 'less dense'} than the national average of ${fmt(national, 0)} people per km². ${density > national * 3 ? 'It is one of the most crowded parts of the country.' : density < national / 3 ? 'It is one of the emptiest parts of the country — most of its land is forest, mountains or coast.' : 'Its density is close to the national picture.'}</p>
<p><a href="#/provinces">&larr; Back to all provinces</a></p>`;
}

export function trendsView(indicator) {
  const s = SERIES[indicator] || SERIES.gdpGrowth;
  const keys = Object.keys(SERIES);
  return `
<p class="crumb"><a href="#/">&larr; Home</a></p>
<h1>Trends</h1>
<p class="lede">Every key indicator, year by year since 2015. Pick an indicator and the chart and table follow.</p>
<div class="controls">
  <label>Indicator
    <select id="trend-indicator" data-action="trend-indicator">
      ${keys.map((k) => `<option value="${k}"${k === indicator ? ' selected' : ''}>${esc(SERIES[k].title)}</option>`).join('')}
    </select>
  </label>
</div>
<section class="card">
  <h2>${esc(s.title)} — ${esc(s.unit)}</h2>
  ${lineChart({ years: s.years, values: s.values, unit: s.unit, dp: 2 })}
  ${src(s.source, s.year)}
</section>
<table class="data-table"><thead><tr><th>Year</th><th>${esc(s.title)} (${esc(s.unit)})</th></tr></thead><tbody>
${s.years.map((y, i) => `<tr><td>${y}</td><td>${fmt(s.values[i], 2)}</td></tr>`).join('')}
</tbody></table>`;
}

export function searchView(q) {
  const query = (q || '').trim().toLowerCase();
  const results = query ? SEARCH_INDEX.filter((i) => i.term.includes(query) || i.text.toLowerCase().includes(query)) : [];
  return `
<p class="crumb"><a href="#/">&larr; Home</a></p>
<h1>Search</h1>
<form id="search-form" data-action="search-form">
  <label>Search the figures <input id="search-input" type="search" name="q" value="${esc(q || '')}" placeholder="Try “inflation”, “Jakarta”, “exports”…"></label>
  <button type="submit">Search</button>
</form>
${query === '' ? '<p>Type a word above — an indicator, a province, a topic — and the figures that match will appear here.</p>' : results.length === 0 ? `<p>No figures match “${esc(q)}”. Try “inflation”, “population”, “Jakarta” or “exports”.</p>` : `<p>${results.length} result${results.length === 1 ? '' : 's'} for “${esc(q)}”.</p><ul class="results">${results.map((r) => `<li><a href="${r.route}">${esc(r.text)}</a></li>`).join('')}</ul>`}
<p class="hint">Popular searches: <a href="#/search?q=inflation">inflation</a> · <a href="#/search?q=population">population</a> · <a href="#/search?q=exports">exports</a> · <a href="#/search?q=Jakarta">Jakarta</a></p>`;
}

export function sourcesView() {
  return `
<p class="crumb"><a href="#/">&larr; Home</a></p>
<h1>Sources and methods</h1>
<p class="lede">Every figure on this site names its source and year on the page where it appears. This page lists them all.</p>
<table class="data-table"><thead><tr><th>Source</th><th>What it provides</th></tr></thead><tbody>
${SOURCES.map((s) => `<tr><td>${esc(s.org)}</td><td>${esc(s.what)}</td></tr>`).join('')}
</tbody></table>
<h2>How to read the figures</h2>
<ul>
  <li>Population figures are BPS mid-year estimates for 2024, rounded to one decimal place; provincial densities are computed from the rounded population and area figures.</li>
  <li>GDP and growth are in current prices unless a figure says otherwise; inflation is the December year-on-year consumer price change.</li>
  <li>Unemployment and poverty are the August and September releases respectively, as BPS publishes them.</li>
  <li>Where a figure is approximate — a rounded share, an average or an estimate — the page says so.</li>
</ul>`;
}

export function notFound() {
  return `<h1>Page not found</h1><p>That section does not exist. <a href="#/">Back to the home page</a>.</p>`;
}

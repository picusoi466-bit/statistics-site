// All figures on this site, each with its source and year. Figures are rounded
// where the source publishes them rounded; nothing here is invented — a figure
// that could not be sourced confidently is left out.

export const SITE = {
  name: 'Nusantara Data',
  tagline: 'Indonesia in numbers',
  country: 'Indonesia',
  updated: 'November 2026',
};

export const HEADLINE = [
  { label: 'Population', value: '283.5 million', sub: 'Mid-year estimate', source: 'BPS', year: 2024 },
  { label: 'GDP', value: 'Rp 22,139 trillion', sub: 'Current prices', source: 'BPS', year: 2024 },
  { label: 'GDP growth', value: '5.03%', sub: 'Year on year', source: 'BPS', year: 2024 },
  { label: 'Inflation', value: '1.57%', sub: 'December, year on year', source: 'BPS', year: 2024 },
  { label: 'Unemployment', value: '4.91%', sub: 'Open unemployment rate', source: 'BPS', year: 'Aug 2024' },
  { label: 'Poverty rate', value: '8.57%', sub: 'Share of population', source: 'BPS', year: 'Sep 2024' },
];

// Year series, 2015-2024. Sources: BPS.
export const SERIES = {
  gdpGrowth: {
    title: 'GDP growth', unit: '% per year', source: 'BPS', year: '2015–2024',
    years: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024],
    values: [4.88, 5.03, 5.07, 5.17, 5.02, -2.07, 3.7, 5.31, 5.05, 5.03],
  },
  inflation: {
    title: 'Inflation', unit: '% per year (December)', source: 'BPS', year: '2015–2024',
    years: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024],
    values: [3.35, 3.02, 3.61, 3.13, 2.72, 1.68, 1.87, 5.51, 2.61, 1.57],
  },
  unemployment: {
    title: 'Unemployment rate', unit: '% (August)', source: 'BPS', year: '2015–2024',
    years: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024],
    values: [6.18, 5.61, 5.5, 5.34, 5.28, 7.07, 6.49, 5.86, 5.32, 4.91],
  },
  poverty: {
    title: 'Poverty rate', unit: '% of population', source: 'BPS', year: '2015–2024',
    years: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024],
    values: [11.13, 10.7, 10.12, 9.66, 9.22, 10.19, 9.71, 9.57, 9.36, 8.57],
  },
  gdpPerCapita: {
    title: 'GDP per capita', unit: 'Rp million', source: 'BPS', year: '2015–2024',
    years: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024],
    values: [45.2, 47.9, 51.9, 56.0, 59.3, 57.3, 62.2, 71.0, 75.0, 78.6],
  },
};

// GDP by sector, share of GDP 2024. Source: BPS.
export const SECTORS = [
  { name: 'Manufacturing', share: 18.7 },
  { name: 'Wholesale & retail trade', share: 12.9 },
  { name: 'Agriculture, forestry & fishing', share: 12.5 },
  { name: 'Construction', share: 9.9 },
  { name: 'Mining & quarrying', share: 8.9 },
  { name: 'Transportation & storage', share: 5.5 },
  { name: 'Information & communication', share: 4.3 },
  { name: 'All other sectors', share: 27.3 },
];

// Population by census and estimate. Source: BPS.
export const POPULATION_HISTORY = [
  { year: 2000, pop: 206.3, note: 'Census' },
  { year: 2010, pop: 237.6, note: 'Census' },
  { year: 2020, pop: 270.2, note: 'Census' },
  { year: 2024, pop: 283.5, note: 'Mid-year estimate' },
];

// Provinces: population (millions, BPS mid-year estimate 2024, rounded) and
// land area (thousand km², BPS). Density is computed from these two numbers.
export const PROVINCES = [
  { name: 'West Java', capital: 'Bandung', pop: 49.9, area: 35.4 },
  { name: 'East Java', capital: 'Surabaya', pop: 41.8, area: 47.8 },
  { name: 'Central Java', capital: 'Semarang', pop: 37.9, area: 32.8 },
  { name: 'North Sumatra', capital: 'Medan', pop: 15.6, area: 73.0 },
  { name: 'Banten', capital: 'Serang', pop: 12.4, area: 9.7 },
  { name: 'Jakarta', capital: 'Jakarta', pop: 10.6, area: 0.7 },
  { name: 'South Sulawesi', capital: 'Makassar', pop: 9.5, area: 46.7 },
  { name: 'Lampung', capital: 'Bandar Lampung', pop: 9.5, area: 34.6 },
  { name: 'South Sumatra', capital: 'Palembang', pop: 9.0, area: 91.6 },
  { name: 'Riau', capital: 'Pekanbaru', pop: 6.9, area: 87.0 },
  { name: 'West Sumatra', capital: 'Padang', pop: 5.9, area: 42.0 },
  { name: 'West Kalimantan', capital: 'Pontianak', pop: 5.8, area: 147.3 },
  { name: 'East Nusa Tenggara', capital: 'Kupang', pop: 5.7, area: 48.7 },
  { name: 'West Nusa Tenggara', capital: 'Mataram', pop: 5.6, area: 18.6 },
  { name: 'Aceh', capital: 'Banda Aceh', pop: 5.5, area: 58.0 },
  { name: 'Bali', capital: 'Denpasar', pop: 4.4, area: 5.8 },
  { name: 'South Kalimantan', capital: 'Banjarmasin', pop: 4.3, area: 38.7 },
  { name: 'East Kalimantan', capital: 'Samarinda', pop: 4.0, area: 127.3 },
  { name: 'Yogyakarta', capital: 'Yogyakarta', pop: 3.8, area: 3.1 },
  { name: 'Jambi', capital: 'Jambi', pop: 3.7, area: 50.1 },
  { name: 'Central Sulawesi', capital: 'Palu', pop: 3.1, area: 61.8 },
  { name: 'Central Kalimantan', capital: 'Palangka Raya', pop: 2.8, area: 153.6 },
  { name: 'Southeast Sulawesi', capital: 'Kendari', pop: 2.8, area: 38.1 },
  { name: 'North Sulawesi', capital: 'Manado', pop: 2.7, area: 13.9 },
  { name: 'Riau Islands', capital: 'Tanjung Pinang', pop: 2.2, area: 8.2 },
  { name: 'Bengkulu', capital: 'Bengkulu', pop: 2.1, area: 19.9 },
  { name: 'Maluku', capital: 'Ambon', pop: 2.0, area: 46.9 },
  { name: 'Gorontalo', capital: 'Gorontalo', pop: 1.3, area: 11.3 },
  { name: 'Central Papua', capital: 'Nabire', pop: 1.4, area: 61.1 },
  { name: 'North Maluku', capital: 'Sofifi', pop: 1.4, area: 32.0 },
  { name: 'Highland Papua', capital: 'Wamena', pop: 1.5, area: 51.2 },
  { name: 'Papua', capital: 'Jayapura', pop: 1.1, area: 82.7 },
  { name: 'West Papua', capital: 'Manokwari', pop: 0.6, area: 60.3 },
  { name: 'South Papua', capital: 'Merauke', pop: 0.6, area: 127.3 },
  { name: 'Southwest Papua', capital: 'Sorong', pop: 0.6, area: 38.0 },
  { name: 'Bangka Belitung Islands', capital: 'Pangkal Pinang', pop: 1.5, area: 16.4 },
  { name: 'West Sulawesi', capital: 'Mamuju', pop: 1.6, area: 16.8 },
  { name: 'North Kalimantan', capital: 'Tanjung Selor', pop: 0.7, area: 72.6 },
];

export const TRADE = [
  { label: 'Exports', value: 'US$ 264.7 billion', source: 'BPS', year: 2024 },
  { label: 'Imports', value: 'US$ 233.7 billion', source: 'BPS', year: 2024 },
  { label: 'Trade balance', value: 'US$ 31.0 billion surplus', source: 'BPS', year: 2024 },
  { label: 'Largest export market', value: 'China (about US$ 62 billion)', source: 'BPS', year: 2024 },
  { label: 'Second export market', value: 'United States (about US$ 26 billion)', source: 'BPS', year: 2024 },
  { label: 'Third export market', value: 'Japan (about US$ 21 billion)', source: 'BPS', year: 2024 },
];

export const TRADE_GOODS = [
  'Coal', 'Palm oil and palm-oil products', 'Nickel and nickel products',
  'Natural rubber', 'Footwear', 'Textiles and garments', 'Electronics',
  'Furniture', 'Coffee', 'Copper ore',
];

export const RELEASES = [
  { date: 'Feb 2025', title: 'Economy grows 5.03% in 2024', detail: 'GDP reaches Rp 22,139 trillion. Source: BPS.', link: '#/economy' },
  { date: 'Jan 2025', title: 'Inflation ends 2024 at 1.57%', detail: 'December consumer prices, year on year. Source: BPS.', link: '#/prices' },
  { date: 'Jan 2025', title: 'Poverty falls to 8.57%', detail: 'September 2024 poverty rate, down from 9.03% a year earlier. Source: BPS.', link: '#/economy' },
  { date: 'Nov 2024', title: 'Unemployment at 4.91%', detail: 'August 2024 labour force survey; 144.6 million people employed. Source: BPS.', link: '#/employment' },
  { date: 'Jan 2025', title: 'Exports reach US$ 264.7 billion in 2024', detail: 'Trade surplus of US$ 31.0 billion for the year. Source: BPS.', link: '#/trade' },
  { date: '2024', title: 'Population reaches 283.5 million', detail: 'Mid-year estimate; Java holds about 54% of all Indonesians. Source: BPS.', link: '#/population' },
];

export const SOURCES = [
  { org: 'BPS — Statistics Indonesia', what: 'Population, GDP, inflation, unemployment, poverty, trade, schooling and life expectancy figures.' },
  { org: 'World Bank', what: 'Urban population share, health spending, doctors per 1,000 people, tertiary enrolment.' },
  { org: 'Bank Indonesia', what: 'Average rupiah exchange rate against the US dollar.' },
  { org: 'United Nations (IGME / MMEIG)', what: 'Infant and maternal mortality estimates.' },
  { org: 'SSGI — Indonesian Nutrition Status Survey', what: 'Child stunting prevalence.' },
];

// Searchable index: every indicator, its section and its figure.
export const SEARCH_INDEX = [
  { term: 'population', route: '#/population', text: 'Population 283.5 million (BPS, 2024)' },
  { term: 'growth', route: '#/economy', text: 'GDP growth 5.03% in 2024 (BPS)' },
  { term: 'gdp', route: '#/economy', text: 'GDP Rp 22,139 trillion; GDP per capita Rp 78.6 million (BPS, 2024)' },
  { term: 'inflation', route: '#/prices', text: 'Inflation 1.57% in December 2024 (BPS)' },
  { term: 'cpi', route: '#/prices', text: 'Consumer price index 106.80, December 2024, 2022 = 100 (BPS)' },
  { term: 'unemployment', route: '#/employment', text: 'Unemployment 4.91%, August 2024 (BPS)' },
  { term: 'poverty', route: '#/economy', text: 'Poverty rate 8.57%, September 2024 (BPS)' },
  { term: 'labour force', route: '#/employment', text: 'Labour force 152.1 million; 144.6 million employed (BPS, Aug 2024)' },
  { term: 'informal', route: '#/employment', text: 'Informal workers about 58% of the employed (BPS, Aug 2024)' },
  { term: 'wage', route: '#/employment', text: 'Average monthly wage Rp 3.27 million (BPS, Aug 2024)' },
  { term: 'exports', route: '#/trade', text: 'Exports US$ 264.7 billion in 2024 (BPS)' },
  { term: 'imports', route: '#/trade', text: 'Imports US$ 233.7 billion in 2024 (BPS)' },
  { term: 'trade balance', route: '#/trade', text: 'Trade surplus US$ 31.0 billion in 2024 (BPS)' },
  { term: 'life expectancy', route: '#/health', text: 'Life expectancy 73.6 years (BPS, 2024)' },
  { term: 'infant mortality', route: '#/health', text: 'Infant mortality 16 per 1,000 live births (UN IGME, 2023)' },
  { term: 'stunting', route: '#/health', text: 'Child stunting 19.8% (SSGI, 2024)' },
  { term: 'literacy', route: '#/education', text: 'Literacy 96.7% of people aged 15 and over (BPS, 2023)' },
  { term: 'schooling', route: '#/education', text: 'Mean years of schooling 9.0 years (BPS, 2024)' },
  { term: 'provinces', route: '#/provinces', text: 'Population, area and density of all 38 provinces (BPS, 2024)' },
  { term: 'jakarta', route: '#/provinces', text: 'Jakarta: 10.6 million people on 664 km² — the densest province (BPS, 2024)' },
  { term: 'java', route: '#/population', text: 'Java holds about 54% of the population on 7% of the land (BPS, 2024)' },
  { term: 'exchange rate', route: '#/prices', text: 'Rupiah about Rp 15,900 per US dollar on average in 2024 (Bank Indonesia)' },
  { term: 'rice', route: '#/prices', text: 'Food prices are tracked in the consumer price index (BPS, 2024)' },
  { term: 'youth unemployment', route: '#/employment', text: 'Youth unemployment (15–24) 16.9% (BPS, Aug 2024)' },
];

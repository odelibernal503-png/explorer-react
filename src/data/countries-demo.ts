import type { CountryDetail } from '../types/country-detail';

export const paisUno: CountryDetail = {
  names: { common: 'El Salvador' },
  population: 6314000,
  region: 'Americas',
  subregion: 'Central America',
  capital: ['San Salvador'],
  tlds: ['.sv'],
  currencies: [
    { code: 'USD', name: 'Dólar estadounidense', symbol: '$' },
    { code: 'BTC', name: 'Bitcoin', symbol: '₿' },
  ],
  languages: [{ name: 'Español' }],
  borders: ['GTM', 'HND'],
  flag: {
    url: 'https://flagcdn.com/w320/sv.png',
    url_svg: 'https://flagcdn.com/sv.svg',
    description: 'Bandera de El Salvador',
  },
  codes: { alpha_2: 'SV' },
};

export const paisDos: CountryDetail = {
  names: { common: 'Costa Rica' },
  population: 5154000,
  region: 'Americas',
  subregion: 'Central America',
  capital: ['San José'],
  tlds: ['.cr'],
  currencies: [{ code: 'CRC', name: 'Colón costarricense', symbol: '₡' }],
  languages: [{ name: 'Español' }],
  borders: ['NIC', 'PAN'],
  flag: {
    url: 'https://flagcdn.com/w320/cr.png',
    url_svg: 'https://flagcdn.com/cr.svg',
    description: 'Bandera de Costa Rica',
  },
  codes: { alpha_2: 'CR' },
};

export const paisTres: CountryDetail = {
  names: { common: 'Japón' },
  population: 125500000,
  region: 'Asia',
  subregion: 'Eastern Asia',
  capital: ['Tokio'],
  tlds: ['.jp'],
  currencies: [{ code: 'JPY', name: 'Yen japonés', symbol: '¥' }],
  languages: [{ name: 'Japonés' }],
  borders: [],
  flag: {
    url: 'https://flagcdn.com/w320/jp.png',
    url_svg: 'https://flagcdn.com/jp.svg',
    description: 'Bandera de Japón',
  },
  codes: { alpha_2: 'JP' },
};

export const paisCuatro: CountryDetail = {
  names: { common: 'Brasil' },
  population: 212559409,
  region: 'Americas',
  subregion: 'South America',
  capital: ['Brasilia'],
  tlds: ['.br'],
  currencies: [{ code: 'BRL', name: 'Real brasileño', symbol: 'R$' }],
  languages: [{ name: 'Portugués' }],
  borders: ['ARG', 'BOL', 'COL', 'GUF', 'GUY', 'PRY', 'PER', 'SUR', 'URY', 'VEN'],
  flag: {
    url: 'https://flagcdn.com/w320/br.png',
    url_svg: 'https://flagcdn.com/br.svg',
    description: 'Bandera de Brasil',
  },
  codes: { alpha_2: 'BR' },
};

export const paisCinco: CountryDetail = {
  names: { common: 'México' },
  population: 128900000,
  region: 'Americas',
  subregion: 'North America',
  capital: ['Ciudad de México'],
  tlds: ['.mx'],
  currencies: [{ code: 'MXN', name: 'Peso mexicano', symbol: '$' }],
  languages: [{ name: 'Español' }],
  borders: ['BLZ', 'GTM', 'USA'],
  flag: {
    url: 'https://flagcdn.com/w320/mx.png',
    url_svg: 'https://flagcdn.com/mx.svg',
    description: 'Bandera de México',
  },
  codes: { alpha_2: 'MX' },
};

export const paisSeis: CountryDetail = {
  names: { common: 'Canadá' },
  population: 40097761,
  region: 'Americas',
  subregion: 'North America',
  capital: ['Ottawa'],
  tlds: ['.ca'],
  currencies: [{ code: 'CAD', name: 'Dólar canadiense', symbol: '$' }],
  languages: [
    { name: 'Inglés' },
    { name: 'Francés' },
  ],
  borders: ['USA'],
  flag: {
    url: 'https://flagcdn.com/w320/ca.png',
    url_svg: 'https://flagcdn.com/ca.svg',
    description: 'Bandera de Canadá',
  },
  codes: { alpha_2: 'CA' },
};

export const paisSiete: CountryDetail = {
  names: { common: 'Argentina' },
  population: 46654581,
  region: 'Americas',
  subregion: 'South America',
  capital: ['Buenos Aires'],
  tlds: ['.ar'],
  currencies: [{ code: 'ARS', name: 'Peso argentino', symbol: '$' }],
  languages: [{ name: 'Español' }],
  borders: ['BOL', 'BRA', 'CHL', 'PRY', 'URY'],
  flag: {
    url: 'https://flagcdn.com/w320/ar.png',
    url_svg: 'https://flagcdn.com/ar.svg',
    description: 'Bandera de Argentina',
  },
  codes: { alpha_2: 'AR' },
};

export const paisOcho: CountryDetail = {
  names: { common: 'España' },
  population: 48373336,
  region: 'Europe',
  subregion: 'Southern Europe',
  capital: ['Madrid'],
  tlds: ['.es'],
  currencies: [{ code: 'EUR', name: 'Euro', symbol: '€' }],
  languages: [{ name: 'Español' }],
  borders: ['AND', 'FRA', 'GIB', 'PRT', 'MAR'],
  flag: {
    url: 'https://flagcdn.com/w320/es.png',
    url_svg: 'https://flagcdn.com/es.svg',
    description: 'Bandera de España',
  },
  codes: { alpha_2: 'ES' },
};

export const paisNueve: CountryDetail = {
  names: { common: 'Francia' },
  population: 68170228,
  region: 'Europe',
  subregion: 'Western Europe',
  capital: ['París'],
  tlds: ['.fr'],
  currencies: [{ code: 'EUR', name: 'Euro', symbol: '€' }],
  languages: [{ name: 'Francés' }],
  borders: ['AND', 'BEL', 'DEU', 'ITA', 'LUX', 'MCO', 'ESP', 'CHE'],
  flag: {
    url: 'https://flagcdn.com/w320/fr.png',
    url_svg: 'https://flagcdn.com/fr.svg',
    description: 'Bandera de Francia',
  },
  codes: { alpha_2: 'FR' },
};

export const paisDiez: CountryDetail = {
  names: { common: 'Alemania' },
  population: 84482267,
  region: 'Europe',
  subregion: 'Western Europe',
  capital: ['Berlín'],
  tlds: ['.de'],
  currencies: [{ code: 'EUR', name: 'Euro', symbol: '€' }],
  languages: [{ name: 'Alemán' }],
  borders: ['AUT', 'BEL', 'CZE', 'DNK', 'FRA', 'LUX', 'NLD', 'POL', 'CHE'],
  flag: {
    url: 'https://flagcdn.com/w320/de.png',
    url_svg: 'https://flagcdn.com/de.svg',
    description: 'Bandera de Alemania',
  },
  codes: { alpha_2: 'DE' },
};

export const paisOnce: CountryDetail = {
  names: { common: 'Corea del Sur' },
  population: 51712619,
  region: 'Asia',
  subregion: 'Eastern Asia',
  capital: ['Seúl'],
  tlds: ['.kr'],
  currencies: [{ code: 'KRW', name: 'Won surcoreano', symbol: '₩' }],
  languages: [{ name: 'Coreano' }],
  borders: ['PRK'],
  flag: {
    url: 'https://flagcdn.com/w320/kr.png',
    url_svg: 'https://flagcdn.com/kr.svg',
    description: 'Bandera de Corea del Sur',
  },
  codes: { alpha_2: 'KR' },
};

export const paisDoce: CountryDetail = {
  names: { common: 'India' },
  population: 1428627663,
  region: 'Asia',
  subregion: 'Southern Asia',
  capital: ['Nueva Delhi'],
  tlds: ['.in'],
  currencies: [{ code: 'INR', name: 'Rupia india', symbol: '₹' }],
  languages: [
    { name: 'Hindi' },
    { name: 'Inglés' },
  ],
  borders: ['BGD', 'BTN', 'MMR', 'CHN', 'NPL', 'PAK'],
  flag: {
    url: 'https://flagcdn.com/w320/in.png',
    url_svg: 'https://flagcdn.com/in.svg',
    description: 'Bandera de India',
  },
  codes: { alpha_2: 'IN' },
};

export const paisTrece: CountryDetail = {
  names: { common: 'Egipto' },
  population: 112716598,
  region: 'Africa',
  subregion: 'Northern Africa',
  capital: ['El Cairo'],
  tlds: ['.eg'],
  currencies: [{ code: 'EGP', name: 'Libra egipcia', symbol: '£' }],
  languages: [{ name: 'Árabe' }],
  borders: ['ISR', 'LBY', 'SDN'],
  flag: {
    url: 'https://flagcdn.com/w320/eg.png',
    url_svg: 'https://flagcdn.com/eg.svg',
    description: 'Bandera de Egipto',
  },
  codes: { alpha_2: 'EG' },
};

export const paisCatorce: CountryDetail = {
  names: { common: 'Sudáfrica' },
  population: 60414495,
  region: 'Africa',
  subregion: 'Southern Africa',
  capital: ['Pretoria', 'Ciudad del Cabo', 'Bloemfontein'],
  tlds: ['.za'],
  currencies: [{ code: 'ZAR', name: 'Rand sudafricano', symbol: 'R' }],
  languages: [
    { name: 'Zulú' },
    { name: 'Xhosa' },
    { name: 'Afrikáans' },
    { name: 'Inglés' },
  ],
  borders: ['BWA', 'LSO', 'MOZ', 'NAM', 'SWZ', 'ZWE'],
  flag: {
    url: 'https://flagcdn.com/w320/za.png',
    url_svg: 'https://flagcdn.com/za.svg',
    description: 'Bandera de Sudáfrica',
  },
  codes: { alpha_2: 'ZA' },
};

export const paisQuince: CountryDetail = {
  names: { common: 'Australia' },
  population: 26439111,
  region: 'Oceania',
  subregion: 'Australia and New Zealand',
  capital: ['Canberra'],
  tlds: ['.au'],
  currencies: [{ code: 'AUD', name: 'Dólar australiano', symbol: 'A$' }],
  languages: [{ name: 'Inglés' }],
  borders: [],
  flag: {
    url: 'https://flagcdn.com/w320/au.png',
    url_svg: 'https://flagcdn.com/au.svg',
    description: 'Bandera de Australia',
  },
  codes: { alpha_2: 'AU' },
};

export const paisDieciseis: CountryDetail = {
  names: { common: 'Nueva Zelanda' },
  population: 5228100,
  region: 'Oceania',
  subregion: 'Australia and New Zealand',
  capital: ['Wellington'],
  tlds: ['.nz'],
  currencies: [{ code: 'NZD', name: 'Dólar neozelandés', symbol: 'NZ$' }],
  languages: [
    { name: 'Inglés' },
    { name: 'Maorí' },
  ],
  borders: [],
  flag: {
    url: 'https://flagcdn.com/w320/nz.png',
    url_svg: 'https://flagcdn.com/nz.svg',
    description: 'Bandera de Nueva Zelanda',
  },
  codes: { alpha_2: 'NZ' },
};

export const countriesDemo: CountryDetail[] = [
  paisUno,
  paisDos,
  paisTres,
  paisCuatro,
  paisCinco,
  paisSeis,
  paisSiete,
  paisOcho,
  paisNueve,
  paisDiez,
  paisOnce,
  paisDoce,
  paisTrece,
  paisCatorce,
  paisQuince,
  paisDieciseis,
];
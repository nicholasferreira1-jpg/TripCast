const COUNTRIES_URL = 'https://api.restcountries.com/countries/v5';
const WEATHER_URL = 'https://api.open-meteo.com/v1/forecast';
const API_KEY = import.meta.env.VITE_RESTCOUNTRIES_KEY;
const FIELDS = 'names.common,codes.alpha_2,flag.url_png,region,capitals,currencies';

// Turn the API format into the simple shape our components use
function formatCountry(country) {
  const capital = country.capitals?.[0];
  const currency = country.currencies?.[0];

  return {
    code: country.codes.alpha_2,
    name: country.names.common,
    flag: country.flag.url_png,
    region: country.region,
    capital: capital ? capital.name : 'None',
    lat: capital?.coordinates.lat,
    lng: capital?.coordinates.lng,
    currency: currency ? `${currency.name} (${currency.symbol})` : 'None',
  };
}

// Get countries from REST Countries
export async function getCountries() {
  const response = await fetch(`${COUNTRIES_URL}?limit=100&response_fields=${FIELDS}`, {
    headers: { Authorization: `Bearer ${API_KEY}` },
  });

  if (!response.ok) {
    throw new Error('Could not load countries');
  }

  const data = await response.json();
  return data.data.objects.map(formatCountry);
}

// Get one country by its 2-letter code (example: BR)
export async function getCountry(code) {
  const response = await fetch(`${COUNTRIES_URL}/codes.alpha_2/${code}?response_fields=${FIELDS}`, {
    headers: { Authorization: `Bearer ${API_KEY}` },
  });

  if (!response.ok) {
    throw new Error('Could not load country');
  }

  const data = await response.json();
  return formatCountry(data.data.objects[0]);
}

// Get the 7-day forecast from Open-Meteo (no key needed)
export async function getWeather(lat, lng) {
  const response = await fetch(
    `${WEATHER_URL}?latitude=${lat}&longitude=${lng}&daily=temperature_2m_max,temperature_2m_min&temperature_unit=fahrenheit&timezone=auto`
  );

  if (!response.ok) {
    throw new Error('Could not load weather');
  }

  return response.json();
}

function formatCountry(country) {
  const capital = country.capitals?.[0];
  const currency = country.currencies?.[0];

  return {
    code: country.codes.alpha_2,
    name: country.names.common,
    flag: country.flag.url_png,
    region: country.region,
    capital: capital ? capital.name : 'None',
    lat: capital?.coordinates.lat,
    lng: capital?.coordinates.lng,
    currency: currency ? `${currency.name} (${currency.symbol})` : 'None',
  };
}
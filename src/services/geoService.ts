import type { Country, CountryOption } from '@/models/geo';
import { getCountriesRaw } from '@/services/api/geoApi';

export function normalizeCountryOptions(
  countries: Country[],
): CountryOption[] {
  return countries.map((country) => ({
    value: country.id,
    label: country.name,
    flag: country.flag,
  }));
}

export async function getCountryOptions(): Promise<CountryOption[]> {
  const countries = await getCountriesRaw();

  return normalizeCountryOptions(countries);
}

export function filterCountryOptions(
  options: CountryOption[],
  query: string,
): CountryOption[] {
  const normalizedQuery = query.trim().toLowerCase();

  if (!normalizedQuery) {
    return options;
  }

  return options.filter((option) =>
    option.label.toLowerCase().includes(normalizedQuery),
  );
}

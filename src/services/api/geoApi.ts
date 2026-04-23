import { getCountries } from './api.js';

import type { Country } from '@/models/geo';

export async function getCountriesRaw(): Promise<Country[]> {
  const response = await getCountries();
  const data = (await response.json()) as Record<string, Country>;

  return Object.values(data);
}

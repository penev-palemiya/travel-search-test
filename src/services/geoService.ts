import type { Country, DestinationOption, GeoSearchEntity } from '@/models/geo';
import { getCountries, searchGeo } from '@/services/api/geoApi';

export function normalizeCountryOptions(
  countries: Country[],
): DestinationOption[] {
  return countries.map((country) => ({
    value: country.id,
    label: country.name,
    type: 'country',
    flag: country.flag,
    countryId: country.id,
  }));
}

export function normalizeGeoSearchOptions(
  entities: GeoSearchEntity[],
): DestinationOption[] {
  return entities.map((entity) => ({
    value: String(entity.id),
    label: entity.name,
    type: entity.type,
    flag: entity.type === 'country' ? entity.flag : undefined,
    countryId: entity.type === 'country' ? entity.id : entity.countryId,
  }));
}

export async function getCountryOptions(): Promise<DestinationOption[]> {
  const countries = await getCountries();

  return normalizeCountryOptions(countries);
}

export function filterCountriesByQuery(
  countries: DestinationOption[],
  query: string,
): DestinationOption[] {
  const normalized = query.trim().toLowerCase();

  if (!normalized) {
    return [];
  }

  return countries.filter((c) => c.label.toLowerCase().includes(normalized));
}

export async function searchDestinationOptions(
  query: string,
): Promise<DestinationOption[]> {
  const entities = await searchGeo(query);

  return normalizeGeoSearchOptions(entities);
}

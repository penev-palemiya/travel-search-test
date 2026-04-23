import {
  getCountries as getCountriesRequest,
  searchGeo as searchGeoRequest,
} from './api.js';

import type { Country, GeoSearchEntity } from '@/models/geo';

export class GeoApiError extends Error {
  code?: number;

  constructor(message: string, code?: number) {
    super(message);
    this.name = 'GeoApiError';
    this.code = code;
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function isCountry(value: unknown): value is Country {
  if (!isRecord(value)) {
    return false;
  }

  return (
    typeof value.id === 'string' &&
    typeof value.name === 'string' &&
    typeof value.flag === 'string'
  );
}

function isGeoSearchEntity(value: unknown): value is GeoSearchEntity {
  if (!isRecord(value) || typeof value.type !== 'string') {
    return false;
  }

  if (value.type === 'country') {
    return isCountry(value);
  }

  if (value.type === 'city') {
    return typeof value.id === 'number' && typeof value.name === 'string';
  }

  if (value.type === 'hotel') {
    return typeof value.id === 'number' && typeof value.name === 'string';
  }

  return false;
}

async function parseResponseJson(response: Response): Promise<unknown> {
  try {
    return await response.json();
  } catch {
    throw new GeoApiError('Geo API returned invalid JSON.', response.status);
  }
}

async function parseRejectedResponse(response: Response): Promise<never> {
  const payload = await parseResponseJson(response);

  if (isRecord(payload) && typeof payload.message === 'string') {
    const code =
      typeof payload.code === 'number' ? payload.code : response.status;
    throw new GeoApiError(payload.message, code);
  }

  throw new GeoApiError('Geo API request failed.', response.status);
}

async function parseApiError(error: unknown): Promise<never> {
  if (error instanceof Response) {
    return parseRejectedResponse(error);
  }

  if (error instanceof Error) {
    throw new GeoApiError(error.message);
  }

  throw new GeoApiError('Unknown geo API error.');
}

function toRecord(payload: unknown): Record<string, unknown> {
  if (!isRecord(payload)) {
    throw new GeoApiError('Geo API returned malformed payload.');
  }

  return payload;
}

export async function getCountries(): Promise<Country[]> {
  try {
    const response = await getCountriesRequest();
    const payload = await parseResponseJson(response);
    const data = Object.values(toRecord(payload));

    if (!data.every(isCountry)) {
      throw new GeoApiError('Geo API returned invalid country entries.');
    }

    return data;
  } catch (error) {
    return parseApiError(error);
  }
}

export async function searchGeo(query: string): Promise<GeoSearchEntity[]> {
  try {
    const response = await searchGeoRequest(query);
    const payload = await parseResponseJson(response);
    const data = Object.values(toRecord(payload));

    if (!data.every(isGeoSearchEntity)) {
      throw new GeoApiError('Geo API returned invalid geo entries.');
    }

    return data;
  } catch (error) {
    return parseApiError(error);
  }
}

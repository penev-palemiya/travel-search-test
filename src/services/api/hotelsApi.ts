import { getHotel as getHotelRequest, getHotels as getHotelsRequest } from './api.js';

import type { RawHotelLike } from '@/models/tour';

export type RawHotel = RawHotelLike & {
  cityId: number;
  countryId: string;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function isRawHotel(value: unknown): value is RawHotel {
  if (!isRecord(value)) {
    return false;
  }

  return (
    typeof value.id === 'number' &&
    typeof value.name === 'string' &&
    typeof value.img === 'string' &&
    typeof value.cityId === 'number' &&
    typeof value.cityName === 'string' &&
    typeof value.countryId === 'string' &&
    typeof value.countryName === 'string'
  );
}

export type HotelServices = Record<string, 'yes' | 'none'>;

export type RawHotelFull = RawHotel & {
  description: string;
  services: HotelServices;
};

function isRawHotelFull(value: unknown): value is RawHotelFull {
  return (
    isRawHotel(value) &&
    typeof (value as Record<string, unknown>).description === 'string' &&
    isRecord((value as Record<string, unknown>).services)
  );
}

export class HotelsApiError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'HotelsApiError';
  }
}

export async function fetchHotelsByCountry(
  countryId: string,
): Promise<RawHotel[]> {
  let response: Response;

  try {
    response = await getHotelsRequest(countryId);
  } catch {
    throw new HotelsApiError('Failed to fetch hotels.');
  }

  let payload: unknown;

  try {
    payload = await response.json();
  } catch {
    throw new HotelsApiError('Hotels API returned invalid JSON.');
  }

  if (!isRecord(payload)) {
    throw new HotelsApiError('Hotels API returned malformed payload.');
  }

  const data = Object.values(payload);

  if (!data.every(isRawHotel)) {
    throw new HotelsApiError('Hotels API returned invalid hotel entries.');
  }

  return data;
}

export async function fetchHotelById(hotelId: number): Promise<RawHotelFull> {
  let response: Response;

  try {
    response = await getHotelRequest(hotelId);
  } catch (error) {
    if (error instanceof Response) {
      let message = 'Hotel not found.';
      try {
        const payload = await error.json();
        if (isRecord(payload) && typeof payload.message === 'string') {
          message = payload.message;
        }
      } catch {
        // ignore
      }
      throw new HotelsApiError(message);
    }
    throw new HotelsApiError('Failed to fetch hotel.');
  }

  let payload: unknown;

  try {
    payload = await response.json();
  } catch {
    throw new HotelsApiError('Hotels API returned invalid JSON.');
  }

  if (!isRawHotelFull(payload)) {
    throw new HotelsApiError('Hotels API returned invalid hotel data.');
  }

  return payload;
}

import type { RawHotel, RawHotelFull } from '@/services/api/hotelsApi';
import { fetchHotelById, fetchHotelsByCountry } from '@/services/api/hotelsApi';
import type { RawHotelLike } from '@/models/tour';

const cache = new Map<string, RawHotel[]>();

export async function getHotelsByCountry(
  countryId: string,
): Promise<RawHotel[]> {
  const cached = cache.get(countryId);

  if (cached) {
    return cached;
  }

  const hotels = await fetchHotelsByCountry(countryId);
  cache.set(countryId, hotels);

  return hotels;
}

export function buildHotelsMap(hotels: RawHotel[]): Map<string, RawHotelLike> {
  return new Map(hotels.map((h) => [String(h.id), h]));
}

export async function getHotelById(hotelId: number): Promise<RawHotelFull> {
  return fetchHotelById(hotelId);
}

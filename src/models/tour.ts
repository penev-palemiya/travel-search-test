import type { SearchPrice } from './search';

export type TourHotelRef = {
  id: string;
  name: string;
  city: string;
  country: string;
  img: string;
};

export type RawHotelLike = {
  id: number;
  name: string;
  img: string;
  cityName: string;
  countryName: string;
};

function formatPrice(amount: number, currency: string): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency.toUpperCase(),
    maximumFractionDigits: 0,
  }).format(amount);
}

function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
  }).format(date);
}

export class TourPrice {
  readonly id: string;
  readonly hotel: TourHotelRef | null;
  readonly amount: number;
  readonly currency: string;
  readonly formattedPrice: string;
  readonly startDate: Date;
  readonly endDate: Date;
  readonly nights: number;
  readonly periodLabel: string;

  private constructor(data: {
    id: string;
    hotel: TourHotelRef | null;
    amount: number;
    currency: string;
    formattedPrice: string;
    startDate: Date;
    endDate: Date;
    nights: number;
    periodLabel: string;
  }) {
    this.id = data.id;
    this.hotel = data.hotel;
    this.amount = data.amount;
    this.currency = data.currency;
    this.formattedPrice = data.formattedPrice;
    this.startDate = data.startDate;
    this.endDate = data.endDate;
    this.nights = data.nights;
    this.periodLabel = data.periodLabel;
  }

  static create(
    raw: SearchPrice,
    hotelsMap: Map<string, RawHotelLike>,
  ): TourPrice {
    const rawHotel = hotelsMap.get(raw.hotelID) ?? null;
    const startDate = new Date(raw.startDate);
    const endDate = new Date(raw.endDate);
    const nights = Math.round(
      (endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24),
    );

    return new TourPrice({
      id: raw.id,
      hotel: rawHotel
        ? {
            id: String(rawHotel.id),
            name: rawHotel.name,
            city: rawHotel.cityName,
            country: rawHotel.countryName,
            img: rawHotel.img,
          }
        : null,
      amount: raw.amount,
      currency: raw.currency,
      formattedPrice: formatPrice(raw.amount, raw.currency),
      startDate,
      endDate,
      nights,
      periodLabel: `${formatDate(startDate)} – ${formatDate(endDate)} · ${nights} night${nights !== 1 ? 's' : ''}`,
    });
  }
}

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

const priceFormatter = new Intl.NumberFormat('uk-UA', {
  maximumFractionDigits: 0,
});

const dateFormatter = new Intl.DateTimeFormat('uk-UA');

function formatPrice(amount: number, currency: string): string {
  return `${priceFormatter.format(amount)} ${currency.toUpperCase()}`;
}

function formatDate(date: Date): string {
  return dateFormatter.format(date);
}

export class TourPrice {
  readonly id: string;
  readonly hotel: TourHotelRef | null;
  readonly amount: number;
  readonly currency: string;
  readonly formattedPrice: string;
  readonly startDate: Date;
  readonly endDate: Date;
  readonly formattedStartDate: string;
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
    formattedStartDate: string;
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
    this.formattedStartDate = data.formattedStartDate;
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
      formattedStartDate: formatDate(startDate),
      nights,
      periodLabel: `${formatDate(startDate)} – ${formatDate(endDate)} · ${nights} ніч${nights === 1 ? '' : nights < 5 ? 'і' : 'ей'}`,
    });
  }
}

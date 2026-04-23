export type Country = {
  id: string;
  name: string;
  flag: string;
};

export type DestinationType = 'country' | 'city' | 'hotel';

export type GeoCountry = Country & {
  type: 'country';
};

export type GeoCity = {
  id: number;
  name: string;
  countryId: string;
  type: 'city';
};

export type GeoHotel = {
  id: number;
  name: string;
  cityId: number;
  cityName: string;
  countryId: string;
  countryName: string;
  img: string;
  type: 'hotel';
};

export type GeoSearchEntity = GeoCountry | GeoCity | GeoHotel;

export type DestinationOption = {
  value: string;
  label: string;
  type: DestinationType;
  flag?: string;
  countryId: string;
};

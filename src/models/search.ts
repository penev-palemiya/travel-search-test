export type SearchStatus =
  | 'idle'
  | 'loading'
  | 'error'
  | 'empty'
  | 'success';

export type SearchPrice = {
  id: string;
  amount: number;
  currency: string;
  startDate: string;
  endDate: string;
  hotelID: string;
};

export type SearchStartPayload = {
  token: string;
  waitUntil: string;
};

export type SearchPendingPayload = {
  code: number;
  error: true;
  message: string;
  waitUntil: string;
};

export type SearchApiErrorPayload = {
  code: number;
  error: true;
  message: string;
  waitUntil?: string;
};

export type SearchPricesPayload = {
  prices: Record<string, SearchPrice>;
};

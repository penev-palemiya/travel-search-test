import { getPrice as getPriceRequest } from './api.js';

import type { SearchPrice } from '@/models/search';

export class PriceApiError extends Error {
  code?: number;

  constructor(message: string, code?: number) {
    super(message);
    this.name = 'PriceApiError';
    this.code = code;
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function isSearchPrice(value: unknown): value is SearchPrice {
  if (!isRecord(value)) return false;

  return (
    typeof value.id === 'string' &&
    typeof value.amount === 'number' &&
    typeof value.currency === 'string' &&
    typeof value.startDate === 'string' &&
    typeof value.endDate === 'string'
  );
}

async function parseRejectedResponse(response: Response): Promise<never> {
  let message = 'Price API request failed.';
  let code = response.status;

  try {
    const payload = await response.json();
    if (isRecord(payload) && typeof payload.message === 'string') {
      message = payload.message;
      if (typeof payload.code === 'number') code = payload.code;
    }
  } catch {
    // ignore parse error
  }

  throw new PriceApiError(message, code);
}

export async function fetchPrice(priceId: string): Promise<SearchPrice> {
  let response: Response;

  try {
    response = await getPriceRequest(priceId);
  } catch (error) {
    if (error instanceof Response) return parseRejectedResponse(error);
    throw new PriceApiError('Failed to fetch price.');
  }

  let payload: unknown;

  try {
    payload = await response.json();
  } catch {
    throw new PriceApiError('Price API returned invalid JSON.');
  }

  if (!isSearchPrice(payload)) {
    throw new PriceApiError('Price API returned invalid payload.');
  }

  return payload;
}

import { getSearchPrices, startSearchPrices, stopSearchPrices } from './api.js';

import type {
  SearchApiErrorPayload,
  SearchPendingPayload,
  SearchPricesPayload,
  SearchStartPayload,
} from '@/models/search';

export class SearchApiError extends Error {
  code: number;
  waitUntil?: string;

  constructor(payload: SearchApiErrorPayload) {
    super(payload.message);
    this.name = 'SearchApiError';
    this.code = payload.code;
    this.waitUntil = payload.waitUntil;
  }
}

async function parseRejectedResponse(response: Response): Promise<never> {
  const payload = (await response.json()) as SearchApiErrorPayload;

  throw new SearchApiError(payload);
}

function asError(error: unknown): Error {
  if (error instanceof Error) {
    return error;
  }

  return new Error('Unknown search API error.');
}

async function parseApiError(error: unknown): Promise<never> {
  if (error instanceof Response) {
    return parseRejectedResponse(error);
  }

  throw asError(error);
}

export async function startPriceSearch(
  countryId: string,
): Promise<SearchStartPayload> {
  try {
    const response = await startSearchPrices(countryId);

    return (await response.json()) as SearchStartPayload;
  } catch (error) {
    return parseApiError(error);
  }
}

export async function getPriceSearchResults(
  token: string,
): Promise<SearchPricesPayload> {
  try {
    const response = await getSearchPrices(token);

    return (await response.json()) as SearchPricesPayload;
  } catch (error) {
    return parseApiError(error);
  }
}

export async function stopPriceSearch(token: string): Promise<void> {
  try {
    await stopSearchPrices(token);
  } catch (error) {
    return parseApiError(error);
  }
}

export function isSearchPendingError(
  error: unknown,
): error is SearchApiError & SearchPendingPayload {
  return error instanceof SearchApiError && error.code === 425;
}

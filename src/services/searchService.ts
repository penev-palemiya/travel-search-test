import { TourPrice } from '@/models/tour';
import type { SearchPrice } from '@/models/search';
import {
  getPriceSearchResults,
  isSearchPendingError,
  SearchApiError,
  startPriceSearch,
  stopPriceSearch,
} from '@/services/api/searchApi';
import { buildHotelsMap, getHotelsByCountry } from '@/services/hotelsService';

const MAX_RETRY_ATTEMPTS = 3;
const FALLBACK_POLL_DELAY_MS = 1000;

function wait(delayMs: number): Promise<void> {
  return new Promise((resolve) => {
    globalThis.setTimeout(resolve, delayMs);
  });
}

function getDelayUntil(waitUntil?: string): number {
  if (!waitUntil) {
    return FALLBACK_POLL_DELAY_MS;
  }

  const targetTimestamp = new Date(waitUntil).getTime();
  const delayMs = targetTimestamp - Date.now();

  return delayMs > 0 ? delayMs : 0;
}

export class StaleSearchError extends Error {
  constructor() {
    super('Stale search response ignored.');
    this.name = 'StaleSearchError';
  }
}

class SearchService {
  private activeRunId = 0;
  private activeToken: string | null = null;

  private isCurrent(runId: number): boolean {
    return runId === this.activeRunId;
  }

  private assertCurrent(runId: number) {
    if (!this.isCurrent(runId)) {
      throw new StaleSearchError();
    }
  }

  private async stopTokenSafely(token: string): Promise<void> {
    try {
      await stopPriceSearch(token);
    } catch {
      // No-op
    }

    if (this.activeToken === token) {
      this.activeToken = null;
    }
  }

  private async cancelActiveSearch(): Promise<void> {
    const token = this.activeToken;

    if (!token) {
      return;
    }

    this.activeToken = null;
    await this.stopTokenSafely(token);
  }

  async runSearch(countryId: string): Promise<TourPrice[]> {
    const runId = ++this.activeRunId;
    await this.cancelActiveSearch();

    const { token, waitUntil } = await startPriceSearch(countryId);

    if (!this.isCurrent(runId)) {
      await this.stopTokenSafely(token);
      throw new StaleSearchError();
    }

    this.activeToken = token;

    try {
      this.assertCurrent(runId);

      const rawPrices = await this.pollPrices({
        retryCount: 0,
        runId,
        token,
        waitUntil,
      });

      this.assertCurrent(runId);

      const hotels = await getHotelsByCountry(countryId);
      const hotelsMap = buildHotelsMap(hotels);

      return rawPrices.map((price) => TourPrice.create(price, hotelsMap));
    } finally {
      await this.stopTokenSafely(token);
    }
  }

  private async pollPrices({
    retryCount,
    runId,
    token,
    waitUntil,
  }: {
    retryCount: number;
    runId: number;
    token: string;
    waitUntil?: string;
  }): Promise<SearchPrice[]> {
    const delayMs = getDelayUntil(waitUntil);

    if (delayMs > 0) {
      await wait(delayMs);
      this.assertCurrent(runId);
    }

    try {
      const { prices } = await getPriceSearchResults(token);

      this.assertCurrent(runId);

      return Object.values(prices);
    } catch (error) {
      this.assertCurrent(runId);

      if (isSearchPendingError(error)) {
        return this.pollPrices({
          retryCount,
          runId,
          token,
          waitUntil: error.waitUntil,
        });
      }

      if (
        error instanceof SearchApiError &&
        retryCount + 1 < MAX_RETRY_ATTEMPTS
      ) {
        return this.pollPrices({
          retryCount: retryCount + 1,
          runId,
          token,
          waitUntil: error.waitUntil,
        });
      }

      throw error;
    }
  }

  async dispose(): Promise<void> {
    this.activeRunId += 1;
    await this.cancelActiveSearch();
  }
}

export function createSearchService(): SearchService {
  return new SearchService();
}

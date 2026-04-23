'use client';

import { useEffect, useMemo } from 'react';

import {
  createSearchService,
  StaleSearchError,
} from '@/services/searchService';
import { useSearchStore } from '@/store/searchStore';

type UseSearchResult = {
  runSearch: (countryId: string) => Promise<void>;
};

export function useSearch(): UseSearchResult {
  const searchService = useMemo(() => createSearchService(), []);

  useEffect(() => {
    return () => {
      void searchService.dispose();
    };
  }, [searchService]);

  async function runSearch(countryId: string) {
    const { setStatus, setPrices, setError } = useSearchStore.getState();

    setStatus('loading');
    setError(null);

    try {
      const prices = await searchService.runSearch(countryId);
      setPrices(prices);
      setStatus(prices.length ? 'success' : 'empty');
    } catch (err) {
      if (err instanceof StaleSearchError) return;
      setError(err instanceof Error ? err.message : 'Помилка пошуку');
      setStatus('error');
    }
  }

  return { runSearch };
}

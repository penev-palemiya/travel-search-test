'use client';

import { useMutation } from '@tanstack/react-query';
import { useEffect, useMemo } from 'react';

import type { TourPrice } from '@/models/tour';
import type { SearchStatus } from '@/models/search';
import {
  createSearchService,
  StaleSearchError,
} from '@/services/searchService';

type UseSearchResult = {
  runSearch: (countryId: string) => Promise<void>;
  status: SearchStatus;
  prices: TourPrice[];
  error: string | null;
};

export function useSearch(): UseSearchResult {
  const searchService = useMemo(() => createSearchService(), []);

  useEffect(() => {
    return () => {
      void searchService.dispose();
    };
  }, [searchService]);

  const mutation = useMutation<TourPrice[], Error, string>({
    mutationFn: (countryId) => searchService.runSearch(countryId),
  });

  async function runSearch(countryId: string) {
    try {
      await mutation.mutateAsync(countryId);
    } catch (caughtError) {
      if (caughtError instanceof StaleSearchError) {
        return;
      }
    }
  }

  const prices = mutation.data ?? [];
  let status: SearchStatus = 'idle';

  if (mutation.isPending) {
    status = 'loading';
  } else if (mutation.isError) {
    status = 'error';
  } else if (mutation.isSuccess) {
    status = prices.length ? 'success' : 'empty';
  }

  return {
    runSearch,
    status,
    prices,
    error: mutation.error?.message ?? null,
  };
}

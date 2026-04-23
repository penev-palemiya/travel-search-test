'use client';

import { useQuery } from '@tanstack/react-query';
import { useMemo } from 'react';

import type { CountryOption } from '@/models/geo';
import {
  filterCountryOptions,
  getCountryOptions,
} from '@/services/geoService';

type UseCountryOptionsResult = {
  data: CountryOption[];
  isLoading: boolean;
  error: string | null;
};

export function useCountryOptions(searchQuery: string): UseCountryOptionsResult {
  const queryResult = useQuery({
    queryKey: ['country-options'],
    queryFn: getCountryOptions,
  });

  const options = useMemo(
    () => filterCountryOptions(queryResult.data ?? [], searchQuery),
    [queryResult.data, searchQuery],
  );

  return {
    data: options,
    isLoading: queryResult.isLoading,
    error:
      queryResult.error instanceof Error ? queryResult.error.message : null,
  };
}

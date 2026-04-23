'use client';

import { useQuery } from '@tanstack/react-query';

import type { DestinationOption } from '@/models/geo';
import { getCountryOptions } from '@/services/geoService';

type UseCountryOptionsResult = {
  data: DestinationOption[];
  isLoading: boolean;
  error: string | null;
};

export function useCountryOptions(): UseCountryOptionsResult {
  const queryResult = useQuery({
    queryKey: ['country-options'],
    queryFn: getCountryOptions,
    staleTime: Infinity,
    gcTime: Infinity,
  });

  return {
    data: queryResult.data ?? [],
    isLoading: queryResult.isLoading,
    error:
      queryResult.error instanceof Error ? queryResult.error.message : null,
  };
}

'use client';

import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { useEffect, useState } from 'react';

import type { DestinationOption } from '@/models/geo';
import {
  filterCountriesByQuery,
  searchDestinationOptions,
} from '@/services/geoService';

const DEBOUNCE_MS = 300;

type UseGeoSearchResult = {
  data: DestinationOption[];
  isLoading: boolean;
  error: string | null;
};

export function useGeoSearch(
  query: string,
  enabled: boolean,
  countries: DestinationOption[],
): UseGeoSearchResult {
  const [debouncedQuery, setDebouncedQuery] = useState(query);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(query);
    }, DEBOUNCE_MS);

    return () => clearTimeout(timer);
  }, [query]);

  const queryResult = useQuery({
    queryKey: ['geo-search-options', debouncedQuery],
    queryFn: () => searchDestinationOptions(debouncedQuery),
    enabled: enabled && debouncedQuery.length > 0,
    placeholderData: keepPreviousData,
  });

  const geoOptions = queryResult.data ?? [];
  const matchedCountries = enabled
    ? filterCountriesByQuery(countries, debouncedQuery)
    : [];

  const geoOptionKeys = new Set(geoOptions.map((o) => `${o.type}:${o.value}`));
  const uniqueCountries = matchedCountries.filter(
    (c) => !geoOptionKeys.has(`${c.type}:${c.value}`),
  );

  return {
    data: [...uniqueCountries, ...geoOptions],
    isLoading: queryResult.isLoading,
    error:
      queryResult.error instanceof Error ? queryResult.error.message : null,
  };
}

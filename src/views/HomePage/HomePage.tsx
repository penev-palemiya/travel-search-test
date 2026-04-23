'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useMemo } from 'react';

import { SearchForm, SearchResultState } from '@/components/features';
import { useSearch } from '@/hooks/useSearch';
import type { DestinationOption, DestinationType } from '@/models/geo';
import { useSearchStore } from '@/store/searchStore';

import styles from './HomePage.module.scss';

function parseDestinationFromParams(
  params: URLSearchParams,
): DestinationOption | null {
  const value = params.get('dest');
  const label = params.get('destLabel');
  const type = params.get('destType') as DestinationType | null;
  const countryId = params.get('destCountry');
  if (!value || !label || !type || !countryId) return null;
  return { value, label, type, countryId };
}

function buildDestinationSearch(destination: DestinationOption): string {
  const params = new URLSearchParams();
  params.set('dest', destination.value);
  params.set('destLabel', destination.label);
  params.set('destType', destination.type);
  params.set('destCountry', destination.countryId);
  return `?${params.toString()}`;
}

export function HomePage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { runSearch } = useSearch();
  const setDestination = useSearchStore((state) => state.setDestination);

  const initialDestination = useMemo(
    () => parseDestinationFromParams(searchParams),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  useEffect(() => {
    if (!initialDestination) return;
    setDestination(initialDestination);
    void runSearch(initialDestination.countryId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function handleSearchSubmit(destination: DestinationOption | null) {
    if (!destination) return;
    setDestination(destination);
    router.replace(buildDestinationSearch(destination));
    void runSearch(destination.countryId);
  }

  return (
    <div className={styles.page}>
      <SearchForm
        initialDestination={initialDestination ?? undefined}
        onSubmit={handleSearchSubmit}
      />
      <SearchResultState />
    </div>
  );
}

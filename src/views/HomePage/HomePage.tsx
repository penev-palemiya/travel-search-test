'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';

import { SearchForm, SearchResultState } from '@/components/features';
import { useSearch } from '@/hooks/useSearch';
import type { DestinationOption, DestinationType } from '@/models/geo';
import type { TourPrice } from '@/models/tour';

import styles from './HomePage.module.scss';

function filterByDestination(
  prices: TourPrice[],
  destination: DestinationOption | null,
): TourPrice[] {
  if (!destination || destination.type === 'country') return prices;
  if (destination.type === 'city') {
    return prices.filter((p) => p.hotel?.city === destination.label);
  }
  return prices.filter((p) => p.hotel?.id === destination.value);
}

function parseDestinationFromParams(
  params: URLSearchParams,
): DestinationOption | null {
  const value = params.get('dest');
  const label = params.get('destLabel');
  const type = params.get('destType') as DestinationType | null;
  const countryId = params.get('destCountry');
  if (!value || !label || !type || !countryId) return null;
  return {
    value,
    label,
    type,
    countryId,
  };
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
  const { error: searchError, prices, runSearch, status } = useSearch();

  const initialDestination = useMemo(
    () => parseDestinationFromParams(searchParams),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  const [selectedDestination, setSelectedDestination] =
    useState<DestinationOption | null>(initialDestination);

  useEffect(() => {
    if (!initialDestination) return;
    void runSearch(initialDestination.countryId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const filteredPrices = useMemo(
    () => filterByDestination(prices, selectedDestination),
    [prices, selectedDestination],
  );

  function handleSearchSubmit(destination: DestinationOption | null) {
    if (!destination) return;
    setSelectedDestination(destination);
    router.replace(buildDestinationSearch(destination));
    void runSearch(destination.countryId);
  }

  return (
    <div className={styles.page}>
      <SearchForm
        initialDestination={initialDestination ?? undefined}
        onSubmit={handleSearchSubmit}
      />
      <SearchResultState
        destination={selectedDestination}
        error={searchError}
        prices={filteredPrices}
        status={status}
      />
    </div>
  );
}

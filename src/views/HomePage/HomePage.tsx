'use client';

import { useMemo, useState } from 'react';

import { SearchForm, SearchResultState } from '@/components/features';
import { useSearch } from '@/hooks/useSearch';
import type { DestinationOption } from '@/models/geo';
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

export function HomePage() {
  const { error: searchError, prices, runSearch, status } = useSearch();
  const [selectedDestination, setSelectedDestination] =
    useState<DestinationOption | null>(null);

  const filteredPrices = useMemo(
    () => filterByDestination(prices, selectedDestination),
    [prices, selectedDestination],
  );

  function handleSearchSubmit(destination: DestinationOption | null) {
    if (!destination) {
      return;
    }

    setSelectedDestination(destination);
    void runSearch(destination.countryId);
  }

  return (
    <div className={styles.page}>
      <SearchForm onSubmit={handleSearchSubmit} />
      <SearchResultState
        destination={selectedDestination}
        error={searchError}
        prices={filteredPrices}
        status={status}
      />
    </div>
  );
}

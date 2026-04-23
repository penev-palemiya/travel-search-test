'use client';

import { SearchForm, SearchResultState } from '@/components/features';
import { useSearch } from '@/hooks/useSearch';
import type { DestinationOption } from '@/models/geo';
import { useState } from 'react';

export function HomePage() {
  const { error: searchError, prices, runSearch, status } = useSearch();
  const [selectedDestination, setSelectedDestination] =
    useState<DestinationOption | null>(null);

  function handleSearchSubmit(selectedDestination: DestinationOption | null) {
    if (!selectedDestination) {
      return;
    }

    setSelectedDestination(selectedDestination);
    void runSearch(selectedDestination.value);
  }

  return (
    <>
      <h1>Search page placeholder</h1>
      <p>Home page placeholder.</p>
      <SearchForm onSubmit={handleSearchSubmit} />
      <SearchResultState
        destination={selectedDestination}
        error={searchError}
        prices={prices}
        status={status}
      />
    </>
  );
}

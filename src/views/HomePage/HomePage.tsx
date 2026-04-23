'use client';

import { SearchForm } from '@/components/features';
import { useCountryOptions } from '@/hooks/useCountryOptions';
import type { CountryOption } from '@/models/geo';

export function HomePage() {
  const { data, isLoading, error } = useCountryOptions();

  function handleSearchSubmit(_selectedDestination: CountryOption | null) {}

  return (
    <>
      <h1>Search page placeholder</h1>
      <p>Home page placeholder.</p>
      <SearchForm
        error={error?.message ?? null}
        isLoading={isLoading}
        options={data}
        onSubmit={handleSearchSubmit}
      />
    </>
  );
}

'use client';

import { useEffect, useState } from 'react';

import type { CountryOption } from '@/models/geo';
import { getCountryOptions } from '@/services/geoService';

type UseCountryOptionsResult = {
  data: CountryOption[];
  isLoading: boolean;
  error: Error | null;
};

export function useCountryOptions(): UseCountryOptionsResult {
  const [data, setData] = useState<CountryOption[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    let isActive = true;

    async function loadCountryOptions() {
      try {
        setIsLoading(true);
        const options = await getCountryOptions();

        if (!isActive) {
          return;
        }

        setData(options);
        setError(null);
      } catch (caughtError) {
        if (!isActive) {
          return;
        }

        setError(
          caughtError instanceof Error
            ? caughtError
            : new Error('Unable to load countries.'),
        );
      } finally {
        if (isActive) {
          setIsLoading(false);
        }
      }
    }

    void loadCountryOptions();

    return () => {
      isActive = false;
    };
  }, []);

  return { data, isLoading, error };
}

'use client';

import Image from 'next/image';
import type { FormEvent } from 'react';
import { useState } from 'react';

import { Combobox } from '@/components/composed';
import { Button, Field, Icon } from '@/components/primitives';
import { useSearchStore } from '@/store/searchStore';
import { useCountryOptions } from '@/hooks/useCountryOptions';
import { useGeoSearch } from '@/hooks/useGeoSearch';
import type { DestinationOption, DestinationType } from '@/models/geo';

import styles from './SearchForm.module.scss';
import type { SearchFormProps } from './SearchForm.types';

const OPTION_TYPE_META: Record<
  DestinationType,
  { icon: 'country' | 'city' | 'hotel'; label: string }
> = {
  country: {
    icon: 'country',
    label: 'Країна',
  },
  city: {
    icon: 'city',
    label: 'Місто',
  },
  hotel: {
    icon: 'hotel',
    label: 'Готель',
  },
};

export function SearchForm({ onSubmit, initialDestination }: SearchFormProps) {
  const isSearching = useSearchStore((state) => state.status === 'loading');
  const [query, setQuery] = useState(initialDestination?.label ?? '');
  const [selectedDestination, setSelectedDestination] =
    useState<DestinationOption | null>(initialDestination ?? null);
  const {
    data: countryOptions,
    isLoading: isCountryLoading,
    error: countryError,
  } = useCountryOptions();
  const normalizedQuery = query.trim();
  const useGeoResults =
    normalizedQuery.length > 0 && selectedDestination?.type !== 'country';
  const {
    data: geoOptions,
    isLoading: isGeoLoading,
    error: geoError,
  } = useGeoSearch(normalizedQuery, useGeoResults, countryOptions);

  const options = useGeoResults ? geoOptions : countryOptions;
  const isLoading = useGeoResults ? isGeoLoading : isCountryLoading;
  const error = useGeoResults ? geoError : countryError;

  function handleSelect(option: DestinationOption) {
    setSelectedDestination(option);
    setQuery(option.label);
  }

  function renderDestinationOption(option: DestinationOption) {
    const typeMeta = OPTION_TYPE_META[option.type];

    return (
      <span className={styles.destinationOption}>
        <span className={styles.typeMarker}>
          <Icon className={styles.typeIcon} name={typeMeta.icon} size={14} />
        </span>
        {option.type === 'country' && option.flag ? (
          <Image
            alt=""
            className={styles.flag}
            height="16"
            src={option.flag}
            width="24"
            unoptimized
          />
        ) : null}
        <span className={styles.optionLabel}>{option.label}</span>
      </span>
    );
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSubmit(selectedDestination);
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <Field
        error={error ?? undefined}
        hint="Оберіть країну або напрямок."
        label="Напрямок"
      >
        <Combobox
          isLoading={isLoading}
          options={options}
          placeholder="Введіть напрямок"
          selectedOption={selectedDestination}
          value={query}
          getOptionKey={(option) => `${option.type}:${option.value}`}
          onChange={(nextValue) => {
            setQuery(nextValue);
            setSelectedDestination(null);
          }}
          onSelect={handleSelect}
          renderOption={renderDestinationOption}
        />
      </Field>

      <div className={styles.actions}>
        <Button disabled={isSearching} type="submit">Знайти</Button>
      </div>
    </form>
  );
}

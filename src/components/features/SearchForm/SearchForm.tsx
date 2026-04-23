'use client';

import Image from 'next/image';
import type { FormEvent } from 'react';
import { useState } from 'react';

import { Combobox } from '@/components/composed';
import { Button, Field } from '@/components/primitives';
import { useCountryOptions } from '@/hooks/useCountryOptions';
import type { CountryOption } from '@/models/geo';

import styles from './SearchForm.module.scss';
import type { SearchFormProps } from './SearchForm.types';

export function SearchForm({
  onSubmit,
}: SearchFormProps) {
  const [query, setQuery] = useState('');
  const [selectedCountry, setSelectedCountry] = useState<CountryOption | null>(
    null,
  );
  const {
    data: options,
    isLoading,
    error,
  } = useCountryOptions(query);

  function handleSelect(option: CountryOption) {
    setSelectedCountry(option);
    setQuery(option.label);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSubmit(selectedCountry);
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <Field
        error={error ?? undefined}
        hint="Choose a destination country."
        label="Destination"
      >
        <Combobox
          isLoading={isLoading}
          loadingText="Loading countries..."
          options={options}
          placeholder="Select country"
          selectedOption={selectedCountry}
          value={query}
          onChange={(nextValue) => {
            setQuery(nextValue);
            setSelectedCountry(null);
          }}
          onSelect={handleSelect}
          renderOption={(option) => (
            <span className={styles.countryOption}>
              <Image
                alt=""
                className={styles.flag}
                height="16"
                src={option.flag}
                width="24"
                unoptimized
              />
              <span>{option.label}</span>
            </span>
          )}
        />
      </Field>

      <div className={styles.actions}>
        <Button type="submit">Search</Button>
      </div>
    </form>
  );
}

import type { CountryOption } from '@/models/geo';

export type SearchFormProps = {
  onSubmit: (selectedDestination: CountryOption | null) => void;
};

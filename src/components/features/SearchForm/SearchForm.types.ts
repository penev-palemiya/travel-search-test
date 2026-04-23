import type { CountryOption } from '@/models/geo';

export type SearchFormProps = {
  options: CountryOption[];
  isLoading?: boolean;
  error?: string | null;
  onSubmit: (selectedDestination: CountryOption | null) => void;
};

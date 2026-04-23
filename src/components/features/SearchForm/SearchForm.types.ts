import type { DestinationOption } from '@/models/geo';

export type SearchFormProps = {
  onSubmit: (selectedDestination: DestinationOption | null) => void;
  initialDestination?: DestinationOption;
};

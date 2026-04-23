import type { CountryOption } from '@/models/geo';
import type { SearchPrice, SearchStatus } from '@/models/search';

export type SearchResultStateProps = {
  destination: CountryOption | null;
  status: SearchStatus;
  prices: SearchPrice[];
  error: string | null;
};

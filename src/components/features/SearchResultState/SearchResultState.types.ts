import type { DestinationOption } from '@/models/geo';
import type { SearchPrice, SearchStatus } from '@/models/search';

export type SearchResultStateProps = {
  destination: DestinationOption | null;
  status: SearchStatus;
  prices: SearchPrice[];
  error: string | null;
};

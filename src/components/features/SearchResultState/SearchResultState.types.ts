import type { DestinationOption } from '@/models/geo';
import type { TourPrice } from '@/models/tour';
import type { SearchStatus } from '@/models/search';

export type SearchResultStateProps = {
  destination: DestinationOption | null;
  status: SearchStatus;
  prices: TourPrice[];
  error: string | null;
};

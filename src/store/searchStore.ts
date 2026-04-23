import { create } from 'zustand';

import type { DestinationOption } from '@/models/geo';
import type { SearchStatus } from '@/models/search';
import type { TourPrice } from '@/models/tour';

function filterByDestination(
  prices: TourPrice[],
  destination: DestinationOption | null,
): TourPrice[] {
  if (!destination || destination.type === 'country') return prices;
  if (destination.type === 'city') {
    return prices.filter((p) => p.hotel?.city === destination.label);
  }
  return prices.filter((p) => p.hotel?.id === destination.value);
}

type SearchState = {
  destination: DestinationOption | null;
  status: SearchStatus;
  prices: TourPrice[];
  error: string | null;
};

type SearchActions = {
  setDestination: (destination: DestinationOption) => void;
  setStatus: (status: SearchStatus) => void;
  setPrices: (prices: TourPrice[]) => void;
  setError: (error: string | null) => void;
};

export const useSearchStore = create<SearchState & SearchActions>((set) => ({
  destination: null,
  status: 'idle',
  prices: [],
  error: null,
  setDestination: (destination) => set({ destination }),
  setStatus: (status) => set({ status }),
  setPrices: (prices) => set({ prices }),
  setError: (error) => set({ error }),
}));

export function useFilteredPrices(): TourPrice[] {
  return useSearchStore((state) =>
    filterByDestination(state.prices, state.destination),
  );
}

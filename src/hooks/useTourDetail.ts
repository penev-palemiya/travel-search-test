'use client';

import { useQuery } from '@tanstack/react-query';
import { useMemo } from 'react';

import { createTourDetail } from '@/models/tour';
import { fetchPrice } from '@/services/api/priceApi';
import { getHotelById } from '@/services/hotelsService';

type UseTourDetailResult = {
  data: ReturnType<typeof createTourDetail> | null;
  isLoading: boolean;
  error: string | null;
};

export function useTourDetail(
  priceId: string | undefined,
  hotelId: number | undefined,
): UseTourDetailResult {
  const priceQuery = useQuery({
    queryKey: ['price', priceId],
    queryFn: () => fetchPrice(priceId!),
    enabled: !!priceId,
  });

  const hotelQuery = useQuery({
    queryKey: ['hotel', hotelId],
    queryFn: () => getHotelById(hotelId!),
    enabled: !!hotelId,
    staleTime: Infinity,
    gcTime: Infinity,
  });

  const data = useMemo(() => {
    if (!priceQuery.data || !hotelQuery.data) return null;

    return createTourDetail(priceQuery.data, hotelQuery.data);
  }, [priceQuery.data, hotelQuery.data]);

  const error =
    (priceQuery.error instanceof Error ? priceQuery.error.message : null) ??
    (hotelQuery.error instanceof Error ? hotelQuery.error.message : null);

  return {
    data,
    isLoading: priceQuery.isLoading || hotelQuery.isLoading,
    error,
  };
}

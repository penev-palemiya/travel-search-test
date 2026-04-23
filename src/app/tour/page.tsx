import { TourPage } from '@/views/TourPage';

type PageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function Page({ searchParams }: PageProps) {
  const params = await searchParams;
  const priceId = typeof params.priceId === 'string' ? params.priceId : undefined;
  const hotelId = typeof params.hotelId === 'string' ? params.hotelId : undefined;

  return <TourPage hotelId={hotelId} priceId={priceId} />;
}

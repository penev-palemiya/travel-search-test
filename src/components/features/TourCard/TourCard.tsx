import Link from 'next/link';

import type { TourPrice } from '@/models/tour';
import { HotelImage } from '@/components/features/HotelImage';

import styles from './TourCard.module.scss';

type TourCardProps = {
  tour: TourPrice;
};

export function TourCard({ tour }: TourCardProps) {
  const href =
    tour.hotel
      ? `/tour?priceId=${tour.id}&hotelId=${tour.hotel.id}`
      : '#';

  return (
    <article className={styles.card}>
      {tour.hotel?.img ? (
        <HotelImage
          alt={tour.hotel.name}
          sizes="(max-width: 600px) 100vw, 325px"
          src={tour.hotel.img}
        />
      ) : (
        <div className={styles.imagePlaceholder} />
      )}

      <div className={styles.body}>
        <h3 className={styles.hotelName}>{tour.hotel?.name ?? '—'}</h3>

        <p className={styles.location}>
          {tour.hotel ? `${tour.hotel.country}, ${tour.hotel.city}` : '—'}
        </p>

        <dl className={styles.details}>
          <div className={styles.detailRow}>
            <dt className={styles.detailLabel}>Старт туру</dt>
            <dd className={styles.detailValue}>{tour.formattedStartDate}</dd>
          </div>
          <div className={styles.detailRow}>
            <dt className={styles.detailLabel}>Тривалість</dt>
            <dd className={styles.detailValue}>{tour.nights} ночей</dd>
          </div>
        </dl>

        <p className={styles.price}>{tour.formattedPrice}</p>

        <Link className={styles.link} href={href}>
          Відкрити ціну
        </Link>
      </div>
    </article>
  );
}

import Image from 'next/image';
import Link from 'next/link';

import type { TourPrice } from '@/models/tour';

import styles from './TourCard.module.scss';

type TourCardProps = {
  tour: TourPrice;
};

export function TourCard({ tour }: TourCardProps) {
  return (
    <article className={styles.card}>
      {tour.hotel?.img ? (
        <div className={styles.imageWrapper}>
          <Image
            alt={tour.hotel.name}
            className={styles.image}
            fill
            sizes="(max-width: 600px) 100vw, 325px"
            src={tour.hotel.img}
            unoptimized
          />
        </div>
      ) : (
        <div className={styles.imagePlaceholder} />
      )}

      <div className={styles.body}>
        <h3 className={styles.hotelName}>
          {tour.hotel?.name ?? '—'}
        </h3>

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

        <Link className={styles.link} href={`/tour?priceId=${tour.id}`}>
          Відкрити ціну
        </Link>
      </div>
    </article>
  );
}

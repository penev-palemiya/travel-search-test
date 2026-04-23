'use client';

import Link from 'next/link';

import { HotelImage } from '@/components/features/HotelImage';
import { Card, Spinner } from '@/components/primitives';
import { useTourDetail } from '@/hooks/useTourDetail';

import styles from './TourPage.module.scss';

type TourPageProps = {
  priceId: string | undefined;
  hotelId: string | undefined;
};

export function TourPage({ priceId, hotelId }: TourPageProps) {
  const hotelIdNum = hotelId ? parseInt(hotelId, 10) : undefined;
  const { data, isLoading, error } = useTourDetail(priceId, hotelIdNum);

  if (!priceId || !hotelId) {
    return (
      <div className={styles.container}>
        <Card className={styles.statusCard}>
          <p>Невірне посилання на тур.</p>
          <Link href="/">← Назад до пошуку</Link>
        </Card>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className={styles.container}>
        <Card className={styles.statusCard}>
          <div className={styles.statusRow}>
            <Spinner label="Завантаження туру" />
            <strong>Завантажуємо тур...</strong>
          </div>
        </Card>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className={styles.container}>
        <Card className={styles.statusCard}>
          <h3>Помилка</h3>
          <p>{error ?? 'Не вдалося завантажити тур.'}</p>
          <Link href="/">← Назад до пошуку</Link>
        </Card>
      </div>
    );
  }

  const { price, description, services } = data;

  return (
    <div className={styles.container}>
      <Link className={styles.back} href="/">
        ← Назад до пошуку
      </Link>

      <Card className={styles.card}>
        <div className={styles.header}>
          <h2 className={styles.hotelName}>{price.hotel?.name ?? '—'}</h2>
          {price.hotel && (
            <p className={styles.location}>
              {price.hotel.country}, {price.hotel.city}
            </p>
          )}
        </div>

        {price.hotel?.img && (
          <HotelImage
            alt={price.hotel.name}
            sizes="(max-width: 700px) 100vw, 650px"
            src={price.hotel.img}
          />
        )}

        <div className={styles.body}>
          {description && (
            <section>
              <h3 className={styles.sectionTitle}>Опис</h3>
              <p>{description}</p>
            </section>
          )}

          {services.length > 0 && (
            <section>
              <h3 className={styles.sectionTitle}>Сервіси</h3>
              <ul className={styles.services}>
                {services.map((service) => (
                  <li className={styles.service} key={service}>
                    {service}
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section className={styles.priceSection}>
            <dl className={styles.details}>
              <div className={styles.detailRow}>
                <dt className={styles.detailLabel}>Старт туру</dt>
                <dd className={styles.detailValue}>
                  {price.formattedStartDate}
                </dd>
              </div>
              <div className={styles.detailRow}>
                <dt className={styles.detailLabel}>Тривалість</dt>
                <dd className={styles.detailValue}>{price.nights} ночей</dd>
              </div>
            </dl>
            <p className={styles.price}>{price.formattedPrice}</p>
          </section>
        </div>
      </Card>
    </div>
  );
}

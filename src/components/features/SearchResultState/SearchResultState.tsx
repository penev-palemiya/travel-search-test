import { Card, Spinner } from '@/components/primitives';
import { useFilteredPrices, useSearchStore } from '@/store/searchStore';

import { TourCard } from '../TourCard';
import styles from './SearchResultState.module.scss';

export function SearchResultState() {
  const status = useSearchStore((state) => state.status);
  const error = useSearchStore((state) => state.error);
  const destination = useSearchStore((state) => state.destination);
  const prices = useFilteredPrices();

  if (status === 'idle') {
    return null;
  }

  if (status === 'loading') {
    return (
      <div className={styles.container}>
        <Card className={styles.statusCard}>
          <div className={styles.statusRow}>
            <Spinner label="Пошук цін" />
            <strong>Шукаємо ціни...</strong>
          </div>
          {destination ? <p>Напрямок: {destination.label}</p> : null}
          <p className={styles.meta}>Очікуємо результати пошуку.</p>
        </Card>
      </div>
    );
  }

  if (status === 'error') {
    return (
      <div className={styles.container}>
        <Card className={styles.statusCard}>
          <h2>Помилка пошуку</h2>
          <p>{error ?? 'Не вдалося виконати пошук.'}</p>
        </Card>
      </div>
    );
  }

  if (status === 'empty') {
    return (
      <div className={styles.container}>
        <Card className={styles.statusCard}>
          <h2>Нічого не знайдено</h2>
          {destination ? <p>Напрямок: {destination.label}</p> : null}
          <p>За вашим запитом турів не знайдено.</p>
        </Card>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.grid}>
        {prices.map((price) => (
          <TourCard key={price.id} tour={price} />
        ))}
      </div>
    </div>
  );
}

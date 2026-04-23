import { Card, Spinner } from '@/components/primitives';

import styles from './SearchResultState.module.scss';
import type { SearchResultStateProps } from './SearchResultState.types';

export function SearchResultState({
  destination,
  status,
  prices,
  error,
}: SearchResultStateProps) {
  if (status === 'idle') {
    return null;
  }

  if (status === 'loading') {
    return (
      <div className={styles.root}>
        <Card className={styles.statusCard}>
          <div className={styles.statusRow}>
            <Spinner label="Searching prices" />
            <strong>Searching prices...</strong>
          </div>
          {destination ? <p>Destination: {destination.label}</p> : null}
          <p className={styles.meta}>
            Waiting and polling until search results are available.
          </p>
        </Card>
      </div>
    );
  }

  if (status === 'error') {
    return (
      <div className={styles.root}>
        <Card className={styles.statusCard}>
          <h2>Search error</h2>
          <p>{error ?? 'Unable to complete search.'}</p>
        </Card>
      </div>
    );
  }

  if (status === 'empty') {
    return (
      <div className={styles.root}>
        <Card className={styles.statusCard}>
          <h2>No results</h2>
          {destination ? <p>Destination: {destination.label}</p> : null}
          <p>No prices were returned for this search.</p>
        </Card>
      </div>
    );
  }

  return (
    <div className={styles.root}>
      <Card className={styles.statusCard}>
        <h2>Search results</h2>
        {destination ? <p>Destination: {destination.label}</p> : null}
        <p className={styles.meta}>Found {prices.length} raw price results.</p>
      </Card>

      <div className={styles.resultList}>
        {prices.map((price) => (
          <Card className={styles.priceRow} key={price.id}>
            <strong>Price ID: {price.id}</strong>
            <span>Hotel ID: {price.hotelID}</span>
            <span>
              Amount: {price.amount} {price.currency}
            </span>
            <span>Start date: {price.startDate}</span>
            <span>End date: {price.endDate}</span>
          </Card>
        ))}
      </div>
    </div>
  );
}

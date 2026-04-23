import { Button, Card, Icon, Spinner } from '@/components/primitives';

import styles from './HomePage.module.scss';

export function HomePage() {
  return (
    <div className={styles.preview}>
      <header className={styles.header}>
        <h1>Primitive preview</h1>
        <p>Base components for styling.</p>
      </header>

      <section className={styles.section}>
        <h2>Buttons</h2>
        <div className={styles.row}>
          <Button>Default</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="ghost">Ghost</Button>
          <Button disabled>Disabled</Button>
        </div>
      </section>
      <section className={styles.section}>
        <h2>Cards</h2>
        <div className={styles.grid}>
          <Card>
            <h3>Card title</h3>
            <p>Generic surface for grouped content.</p>
          </Card>
          <Card>
            <h3>Another card</h3>
            <p>Same primitive, different content.</p>
          </Card>
        </div>
      </section>
      <section className={styles.section}>
        <h2>Spinner</h2>
        <div className={styles.row}>
          <Spinner />
          <Spinner label="Loading example" />
        </div>
      </section>
      <section className={styles.section}>
        <h2>Icons</h2>
        <div className={styles.row}>
          <Icon name="arrow" size={24} />
          <Icon name="country" size={24} />
          <Icon name="city" size={24} />
          <Icon name="hotel" size={24} />
        </div>
      </section>
    </div>
  );
}

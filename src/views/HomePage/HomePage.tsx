import { Button } from '@/components/primitives';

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
    </div>
  );
}

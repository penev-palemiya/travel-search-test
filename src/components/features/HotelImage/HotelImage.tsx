import Image from 'next/image';

import styles from './HotelImage.module.scss';

type HotelImageProps = {
  src: string;
  alt: string;
  sizes?: string;
};

export function HotelImage({ src, alt, sizes }: HotelImageProps) {
  return (
    <div className={styles.wrapper}>
      <Image
        fill
        alt={alt}
        className={styles.image}
        sizes={sizes ?? '100vw'}
        src={src}
        unoptimized
      />
    </div>
  );
}

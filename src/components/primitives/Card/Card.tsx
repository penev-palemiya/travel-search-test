import { classNames } from '../classNames';
import styles from './Card.module.scss';
import type { CardProps } from './Card.types';

export function Card({ className, ...props }: CardProps) {
  return <div className={classNames(styles.card, className)} {...props} />;
}

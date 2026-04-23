import { classNames } from '../classNames';
import styles from './Spinner.module.scss';
import type { SpinnerProps } from './Spinner.types';

export function Spinner({
  className,
  label = 'Loading',
  ...props
}: SpinnerProps) {
  return (
    <span
      className={classNames(styles.spinner, className)}
      role="status"
      aria-label={label}
      {...props}
    />
  );
}

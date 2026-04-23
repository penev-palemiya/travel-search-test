import { classNames } from '../classNames';
import styles from './Input.module.scss';
import type { InputProps } from './Input.types';

export function Input({ className, invalid, ...props }: InputProps) {
  return (
    <input
      className={classNames(styles.input, className)}
      aria-invalid={invalid || undefined}
      {...props}
    />
  );
}

import { forwardRef } from 'react';

import { classNames } from '../classNames';
import styles from './Input.module.scss';
import type { InputProps } from './Input.types';

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { className, invalid, ...props },
  ref,
) {
  return (
    <input
      ref={ref}
      className={classNames(styles.input, className)}
      aria-invalid={invalid || undefined}
      {...props}
    />
  );
});

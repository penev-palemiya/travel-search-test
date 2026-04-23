'use client';

import { classNames } from '../classNames';
import styles from './Button.module.scss';
import type { ButtonProps } from './Button.types';

export function Button({
  className,
  type = 'button',
  variant = 'default',
  ...props
}: ButtonProps) {
  return (
    <button
      className={classNames(styles.button, styles[variant], className)}
      type={type}
      {...props}
    />
  );
}

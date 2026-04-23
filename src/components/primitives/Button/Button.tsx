'use client';

import type { ComponentPropsWithoutRef } from 'react';

import { classNames } from '../classNames';
import styles from './Button.module.scss';

export type ButtonVariant = 'default' | 'secondary' | 'ghost';

export type ButtonProps = {
  variant?: ButtonVariant;
} & ComponentPropsWithoutRef<'button'>;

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

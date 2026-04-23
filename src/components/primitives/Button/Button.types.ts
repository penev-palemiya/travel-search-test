import type { ComponentPropsWithoutRef } from 'react';

export type ButtonVariant = 'default' | 'secondary' | 'ghost';

export type ButtonProps = {
  variant?: ButtonVariant;
} & ComponentPropsWithoutRef<'button'>;

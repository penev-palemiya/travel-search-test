import type { ComponentPropsWithoutRef } from 'react';

export type InputProps = {
  invalid?: boolean;
} & ComponentPropsWithoutRef<'input'>;

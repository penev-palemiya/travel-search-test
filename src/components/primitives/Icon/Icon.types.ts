import type { SVGProps } from 'react';

export type IconName = 'arrow' | 'city' | 'close' | 'country' | 'hotel';

export type IconProps = {
  name: IconName;
  className?: string;
  size?: number;
} & Omit<SVGProps<SVGSVGElement>, 'name'>;

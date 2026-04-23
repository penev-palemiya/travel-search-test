import type { SVGProps } from 'react';

export type IconName = 'arrow' | 'city' | 'country' | 'hotel';

export type IconProps = {
  name: IconName;
  className?: string;
  size?: number;
} & Omit<SVGProps<SVGSVGElement>, 'name'>;

import { classNames } from '../classNames';
import styles from './Icon.module.scss';
import type { IconProps } from './Icon.types';

export function Icon({ name, className, size = 16, ...props }: IconProps) {
  return (
    <svg
      className={classNames(styles.icon, className)}
      width={size}
      height={size}
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <use href={`#icon-${name}`} />
    </svg>
  );
}

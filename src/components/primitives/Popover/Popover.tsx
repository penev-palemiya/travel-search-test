import { classNames } from '../classNames';
import styles from './Popover.module.scss';
import type { PopoverProps } from './Popover.types';

export function Popover({ className, ...props }: PopoverProps) {
  return <div className={classNames(styles.popover, className)} {...props} />;
}

import { classNames } from '../classNames';
import styles from './Field.module.scss';
import type { FieldProps } from './Field.types';

export function Field({
  label,
  htmlFor,
  hint,
  error,
  children,
  className,
}: FieldProps) {
  return (
    <div className={classNames(styles.field, className)}>
      <label htmlFor={htmlFor}>{label}</label>
      {children}
      {error ? (
        <small className={classNames(styles.message, styles.error)}>
          {error}
        </small>
      ) : null}
      {hint && !error ? (
        <small className={classNames(styles.message, styles.hint)}>
          {hint}
        </small>
      ) : null}
    </div>
  );
}

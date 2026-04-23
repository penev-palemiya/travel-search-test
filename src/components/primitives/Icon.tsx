type IconProps = {
  name: string;
  className?: string;
  size?: number;
};

export function Icon({ name, className, size = 16 }: IconProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      fill="currentColor"
      aria-hidden="true"
    >
      <use href={`#${name}`} />
    </svg>
  );
}

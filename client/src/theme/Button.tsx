import { Button as RadixButton } from '@radix-ui/themes';
import type { ButtonProps } from '@radix-ui/themes';
import cx from 'clsx';
import styles from './Button.module.css';

export function Button({ variant, className, ...props }: ButtonProps) {
  // Default variant is "solid" in Radix UI
  const isDefaultVariant = variant === undefined || variant === 'solid';
  const isOutlineVariant = variant === 'outline';

  return (
    <RadixButton
      variant={variant}
      className={cx(
        isDefaultVariant && styles.defaultVariant,
        isOutlineVariant && styles.outlineVariant,
        className
      )}
      {...props}
    />
  );
}


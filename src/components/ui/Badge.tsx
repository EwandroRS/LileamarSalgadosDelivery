import { ReactNode } from 'react';

export type BadgeVariant = 'brand' | 'brandSolid' | 'loyalty' | 'loyaltyOnDark' | 'neutral';

interface BadgeProps {
  variant?: BadgeVariant;
  children: ReactNode;
  className?: string;
}

const VARIANT_CLASSES: Record<BadgeVariant, string> = {
  brand: 'bg-brand-soft text-brand border border-brand-border',
  brandSolid: 'bg-brand text-ink-inverse border border-transparent',
  loyalty: 'bg-loyalty-soft text-loyalty-ink border border-loyalty-border',
  loyaltyOnDark: 'bg-brand-dark text-loyalty-accent border border-loyalty-accent/35',
  neutral: 'bg-surface-subtle text-ink-secondary border border-border-subtle',
};

export function Badge({ variant = 'neutral', children, className = '' }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold leading-5 ${VARIANT_CLASSES[variant]} ${className}`}
    >
      {children}
    </span>
  );
}

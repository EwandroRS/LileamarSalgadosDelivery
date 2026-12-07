import { ButtonHTMLAttributes, ReactNode } from 'react';

interface ChipProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  active?: boolean;
  tone?: 'default' | 'loyalty';
  count?: number;
  children: ReactNode;
}

export function Chip({
  active = false,
  tone = 'default',
  count,
  className = '',
  type = 'button',
  children,
  ...props
}: ChipProps) {
  const toneClasses =
    tone === 'loyalty'
      ? active
        ? 'border-loyalty-border bg-loyalty-soft text-loyalty-ink'
        : 'border-border-strong bg-surface-card text-ink-primary hover:border-loyalty-gold'
      : active
        ? 'border-brand bg-brand text-ink-inverse'
        : 'border-border-strong bg-surface-card text-ink-primary hover:border-brand hover:text-brand';

  return (
    <button
      type={type}
      className={`inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-full border px-4 py-2 text-sm font-semibold transition-colors duration-150 ${toneClasses} ${className}`}
      {...props}
    >
      {children}
      {typeof count === 'number' && (
        <span
          className={`price-num text-xs ${
            active && tone === 'default' ? 'text-brand-on-dark' : 'text-ink-muted'
          }`}
        >
          {count}
        </span>
      )}
    </button>
  );
}

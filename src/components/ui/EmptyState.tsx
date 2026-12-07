import { ReactNode } from 'react';

interface EmptyStateProps {
  icon?: ReactNode;
  title: string;
  description: string;
  action?: ReactNode;
  compact?: boolean;
}

export function EmptyState({
  icon,
  title,
  description,
  action,
  compact = false,
}: EmptyStateProps) {
  return (
    <div
      className={`flex flex-col items-center justify-center text-center ${
        compact
          ? 'px-6 py-10'
          : 'rounded-card border border-border-subtle bg-surface-card px-6 py-12 shadow-card'
      }`}
    >
      {icon && <div className="mb-3 text-ink-muted">{icon}</div>}
      <p className="font-display text-base font-bold text-ink-primary">{title}</p>
      <p className="mt-1 max-w-xs text-sm leading-relaxed text-ink-secondary">{description}</p>
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

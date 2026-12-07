import { ReactNode } from 'react';

export interface SegmentOption<T extends string> {
  id: T;
  label: string;
  icon?: ReactNode;
}

interface SegmentedControlProps<T extends string> {
  options: readonly SegmentOption<T>[];
  value: T;
  onChange: (value: T) => void;
  ariaLabel: string;
  surface?: 'light' | 'onDark';
  size?: 'sm' | 'md';
  fullWidth?: boolean;
}

export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
  ariaLabel,
  surface = 'light',
  size = 'md',
  fullWidth = false,
}: SegmentedControlProps<T>) {
  const containerClasses =
    surface === 'onDark'
      ? 'bg-brand-dark border border-ink-inverse/15 p-1'
      : 'bg-surface-subtle border border-border-subtle p-1';

  const heightClasses = size === 'sm' ? 'min-h-9 px-3 py-1.5 text-xs' : 'min-h-11 px-3.5 py-2 text-sm';

  return (
    <div
      role="radiogroup"
      aria-label={ariaLabel}
      className={`inline-flex rounded-control ${containerClasses} ${fullWidth ? 'grid w-full' : ''}`}
      style={fullWidth ? { gridTemplateColumns: `repeat(${options.length}, minmax(0, 1fr))` } : undefined}
    >
      {options.map((option) => {
        const isSelected = option.id === value;
        const itemClasses =
          surface === 'onDark'
            ? isSelected
              ? 'bg-surface-card text-brand shadow-card'
              : 'text-brand-on-dark hover:text-ink-inverse'
            : isSelected
              ? 'bg-surface-card text-brand border border-brand-border shadow-card'
              : 'border border-transparent text-ink-secondary hover:text-ink-primary';

        return (
          <button
            key={option.id}
            type="button"
            role="radio"
            aria-checked={isSelected}
            onClick={() => onChange(option.id)}
            className={`inline-flex items-center justify-center gap-1.5 rounded-control font-semibold transition-colors duration-150 ${heightClasses} ${itemClasses}`}
          >
            {option.icon}
            <span>{option.label}</span>
          </button>
        );
      })}
    </div>
  );
}

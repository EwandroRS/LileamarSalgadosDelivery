import { Minus, Plus } from 'lucide-react';

interface QuantityStepperProps {
  quantity: number;
  onDecrement: () => void;
  onIncrement: () => void;
  decrementLabel: string;
  incrementLabel: string;
  size?: 'compact' | 'default';
  fullWidthMobile?: boolean;
}

export function QuantityStepper({
  quantity,
  onDecrement,
  onIncrement,
  decrementLabel,
  incrementLabel,
  size = 'default',
  fullWidthMobile = false,
}: QuantityStepperProps) {
  const isCompact = size === 'compact';

  return (
    <div
      className={`inline-flex items-center justify-between gap-1 rounded-control border border-brand-border bg-brand-soft p-0.5 ${
        fullWidthMobile ? 'w-full sm:w-auto' : ''
      }`}
    >
      <button
        type="button"
        onClick={onDecrement}
        aria-label={decrementLabel}
        className={`flex items-center justify-center rounded-control bg-surface-card text-brand transition-colors duration-150 hover:bg-brand hover:text-ink-inverse ${
          isCompact ? 'h-9 w-9' : 'h-10 w-10'
        }`}
      >
        <Minus className="h-4 w-4" />
      </button>
      <span
        className={`price-num text-center font-bold text-brand ${
          isCompact ? 'min-w-7 text-xs' : 'min-w-8 text-sm'
        }`}
      >
        {quantity}
      </span>
      <button
        type="button"
        onClick={onIncrement}
        aria-label={incrementLabel}
        className={`flex items-center justify-center rounded-control bg-brand text-ink-inverse transition-colors duration-150 hover:bg-brand-hover ${
          isCompact ? 'h-9 w-9' : 'h-10 w-10'
        }`}
      >
        <Plus className="h-4 w-4" />
      </button>
    </div>
  );
}

import { X } from 'lucide-react';
import { ReactNode, useEffect } from 'react';

interface ModalSheetProps {
  isOpen: boolean;
  onClose: () => void;
  titleId?: string;
  ariaLabel?: string;
  variant?: 'sheet' | 'drawer';
  headerTone?: 'light' | 'brand';
  title?: ReactNode;
  hideHeader?: boolean;
  children: ReactNode;
}

export function ModalSheet({
  isOpen,
  onClose,
  titleId,
  ariaLabel,
  variant = 'sheet',
  headerTone = 'light',
  title,
  hideHeader = false,
  children,
}: ModalSheetProps) {
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  if (variant === 'drawer') {
    return (
      <div
        role="dialog"
        aria-modal="true"
        aria-label={ariaLabel}
        className="fixed inset-0 z-drawer flex justify-end bg-surface-overlay lg:hidden"
        onClick={onClose}
      >
        <div
          className="animate-drawer-in flex h-full w-full max-w-md flex-col bg-surface-page shadow-overlay"
          onClick={(event) => event.stopPropagation()}
        >
          {children}
        </div>
      </div>
    );
  }

  const isBrandHeader = headerTone === 'brand';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      aria-label={!titleId ? ariaLabel : undefined}
      className="fixed inset-0 z-modal flex items-end justify-center bg-surface-overlay p-0 sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        className="animate-sheet-in relative flex max-h-sheet-max w-full max-w-lg flex-col overflow-hidden rounded-t-card border border-border-subtle bg-surface-card shadow-overlay sm:rounded-card"
        onClick={(event) => event.stopPropagation()}
      >
        {!hideHeader && (
          <div
            className={`flex items-center justify-between border-b px-5 py-3.5 sm:px-6 ${
              isBrandHeader
                ? 'border-brand-hover bg-brand text-ink-inverse'
                : 'border-border-subtle bg-surface-card text-ink-primary'
            }`}
          >
            <h2 id={titleId} className="font-display text-lg font-bold">
              {title}
            </h2>
            <button
              type="button"
              onClick={onClose}
              aria-label="Fechar janela"
              className={`flex h-11 w-11 -mr-2 items-center justify-center rounded-control transition-colors duration-150 ${
                isBrandHeader
                  ? 'text-brand-on-dark hover:bg-brand-hover hover:text-ink-inverse'
                  : 'text-ink-secondary hover:bg-surface-subtle hover:text-ink-primary'
              }`}
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        )}
        {children}
      </div>
    </div>
  );
}

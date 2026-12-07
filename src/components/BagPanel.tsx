import { Award, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { CartItem, Product } from '../types/domain';
import { calculateLoyaltyPoints, formatBRL } from '../utils/format';
import { Button, EmptyState, QuantityStepper } from './ui';

interface BagPanelProps {
  items: CartItem[];
  suggestions?: Product[];
  onQuickAddSuggestion?: (product: Product) => void;
  onIncrement: (productId: string, notes?: string) => void;
  onDecrement: (productId: string, notes?: string) => void;
  onClear: () => void;
  onCheckout: () => void;
}

export function BagPanel({
  items,
  suggestions = [],
  onQuickAddSuggestion,
  onIncrement,
  onDecrement,
  onClear,
  onCheckout,
}: BagPanelProps) {
  const total = items.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const totalItems = items.reduce((acc, item) => acc + item.quantity, 0);
  const eligibleSubtotal = items.reduce(
    (acc, item) =>
      item.product.hasLoyaltyPoints ? acc + item.product.price * item.quantity : acc,
    0
  );
  const earnedPoints = calculateLoyaltyPoints(eligibleSubtotal);

  return (
    <div className="flex h-full flex-col rounded-card border border-border-subtle bg-surface-card shadow-card">
      <div className="flex items-center justify-between border-b border-border-subtle px-5 py-3.5">
        <div>
          <h2 className="font-display text-base font-bold text-ink-primary">Sua sacola</h2>
          <p className="text-xs text-ink-secondary">
            {totalItems === 0
              ? 'Ainda sem itens'
              : `${totalItems} ${totalItems === 1 ? 'item selecionado' : 'itens selecionados'}`}
          </p>
        </div>

        {items.length > 0 && (
          <Button variant="danger" size="sm" onClick={onClear}>
            <Trash2 className="h-3.5 w-3.5" />
            Limpar
          </Button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="flex flex-1 items-center justify-center">
          <EmptyState
            compact
            icon={<ShoppingBag className="h-7 w-7" />}
            title="Sua sacola está vazia"
            description="Toque em Adicionar nos salgados, molhos ou bebidas para montar seu pedido."
          />
        </div>
      ) : (
        <>
          <ul className="max-h-96 flex-1 divide-y divide-border-subtle overflow-y-auto px-5 py-1">
            {items.map((item) => (
              <li key={`${item.product.id}-${item.notes ?? ''}`} className="py-3.5">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold leading-snug text-ink-primary">
                      {item.product.name}
                    </p>
                    {item.notes && (
                      <p className="mt-0.5 text-xs text-ink-secondary">Obs.: {item.notes}</p>
                    )}
                    <p className="price-num mt-1 text-sm font-bold text-brand">
                      {formatBRL(item.product.price * item.quantity)}
                    </p>
                  </div>

                  <QuantityStepper
                    quantity={item.quantity}
                    onDecrement={() => onDecrement(item.product.id, item.notes)}
                    onIncrement={() => onIncrement(item.product.id, item.notes)}
                    decrementLabel={`Diminuir ${item.product.name}`}
                    incrementLabel={`Aumentar ${item.product.name}`}
                    size="compact"
                  />
                </div>
              </li>
            ))}
          </ul>

          <div className="space-y-3 rounded-b-card border-t border-border-subtle bg-surface-page p-4 sm:p-5">
            {suggestions.length > 0 && onQuickAddSuggestion && (
              <div className="space-y-2 rounded-control border border-border-subtle bg-surface-card p-3">
                <p className="text-xs font-semibold text-ink-secondary">
                  Vai bem com seu pedido
                </p>
                <div className="space-y-2">
                  {suggestions.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-2 text-xs"
                    >
                      <span className="truncate font-medium text-ink-primary">
                        {item.name}
                      </span>
                      <button
                        type="button"
                        onClick={() => onQuickAddSuggestion(item)}
                        className="price-num inline-flex min-h-9 shrink-0 items-center gap-1 rounded-control border border-brand-border bg-brand-soft px-2.5 py-1 text-xs font-bold text-brand transition-colors duration-150 hover:bg-brand hover:text-ink-inverse"
                      >
                        <Plus className="h-3.5 w-3.5" />
                        {formatBRL(item.price)}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {earnedPoints > 0 && (
              <div className="flex items-center justify-between rounded-control border border-loyalty-border bg-loyalty-soft px-3 py-2 text-xs font-medium text-loyalty-ink">
                <span className="inline-flex items-center gap-1.5">
                  <Award className="h-3.5 w-3.5 text-loyalty-gold" />
                  Você ganha neste pedido
                </span>
                <span className="price-num font-bold">+{earnedPoints} pts</span>
              </div>
            )}

            <div className="flex items-baseline justify-between pt-1">
              <span className="text-sm font-medium text-ink-secondary">Total dos itens</span>
              <span className="price-num text-xl font-extrabold text-ink-primary">
                {formatBRL(total)}
              </span>
            </div>

            <Button variant="primary" size="lg" fullWidth onClick={onCheckout}>
              <span>Fechar pedido</span>
              <span className="price-num font-bold">· {formatBRL(total)}</span>
            </Button>
          </div>
        </>
      )}
    </div>
  );
}

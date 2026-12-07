import { Award, Minus, Plus, ShoppingBag, Sparkles, Trash2 } from 'lucide-react';
import { CartItem, Product } from '../types/domain';
import { calculateLoyaltyPoints, formatBRL } from '../utils/format';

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
    <div className="flex h-full flex-col rounded-2xl border border-[#E5E7E2] bg-white shadow-xs">
      <div className="flex items-center justify-between border-b border-[#E5E7E2] px-5 py-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#E8F1EB] text-[#0F3D1E]">
            <ShoppingBag className="h-4.5 w-4.5" />
          </div>
          <div>
            <h2 className="font-display text-base font-bold text-[#141A15]">Sua Sacola</h2>
            <p className="text-xs text-[#525E54]">
              {totalItems === 0
                ? 'Nenhum item selecionado'
                : `${totalItems} ${totalItems === 1 ? 'item' : 'itens'}`}
            </p>
          </div>
        </div>

        {items.length > 0 && (
          <button
            type="button"
            onClick={onClear}
            className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium text-[#6B776D] transition hover:bg-[#F8F7F4] hover:text-[#B91C1C]"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Limpar
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center px-6 py-12 text-center">
          <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F8F7F4] text-[#8C988E]">
            <ShoppingBag className="h-6 w-6" />
          </div>
          <p className="font-display text-sm font-semibold text-[#141A15]">
            Sua sacola está vazia
          </p>
          <p className="mt-1 max-w-[220px] text-xs leading-relaxed text-[#525E54]">
            Escolha salgados, molhos ou bebidas no cardápio para montar seu pedido.
          </p>
        </div>
      ) : (
        <>
          <ul className="flex-1 divide-y divide-[#F0F1EC] overflow-y-auto px-5 py-2 max-h-[380px] lg:max-h-[420px]">
            {items.map((item) => (
              <li key={`${item.product.id}-${item.notes ?? ''}`} className="py-3.5">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-[#141A15] leading-snug">
                      {item.product.name}
                    </p>
                    {item.notes && (
                      <p className="mt-0.5 text-xs text-[#6B776D]">Obs.: {item.notes}</p>
                    )}
                    <p className="mt-1 text-xs font-semibold text-[#0F3D1E]">
                      {formatBRL(item.product.price * item.quantity)}
                    </p>
                  </div>

                  <div className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-[#E5E7E2] bg-[#F8F7F4] p-0.5">
                    <button
                      type="button"
                      onClick={() => onDecrement(item.product.id, item.notes)}
                      aria-label={`Diminuir ${item.product.name}`}
                      className="flex h-7 w-7 items-center justify-center rounded-md bg-white text-[#141A15] transition hover:bg-[#E8F1EB] hover:text-[#0F3D1E]"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="min-w-5 text-center text-xs font-bold text-[#141A15]">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => onIncrement(item.product.id, item.notes)}
                      aria-label={`Aumentar ${item.product.name}`}
                      className="flex h-7 w-7 items-center justify-center rounded-md bg-white text-[#141A15] transition hover:bg-[#E8F1EB] hover:text-[#0F3D1E]"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <div className="space-y-3 border-t border-[#E5E7E2] bg-[#FAF9F6] p-5 rounded-b-2xl">
            {suggestions.length > 0 && onQuickAddSuggestion && (
              <div className="space-y-2 rounded-xl border border-[#E5E7E2] bg-white p-3">
                <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-[#0F3D1E]">
                  <Sparkles className="h-3.5 w-3.5 text-[#B45309]" />
                  Combine com seu pedido
                </p>
                <div className="space-y-1.5">
                  {suggestions.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-2 text-xs"
                    >
                      <span className="truncate font-medium text-[#141A15]">
                        {item.name}
                      </span>
                      <button
                        type="button"
                        onClick={() => onQuickAddSuggestion(item)}
                        className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-[#E8F1EB] px-2 py-1 text-[11px] font-semibold text-[#0F3D1E] transition hover:bg-[#0F3D1E] hover:text-white"
                      >
                        <Plus className="h-3 w-3" />
                        {formatBRL(item.price)}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {earnedPoints > 0 && (
              <div className="flex items-center justify-between rounded-xl border border-[#FDE68A] bg-[#FEF7E0] px-3 py-2 text-xs font-medium text-[#92400E]">
                <span className="inline-flex items-center gap-1.5">
                  <Award className="h-3.5 w-3.5" />
                  Pontos neste pedido
                </span>
                <span className="font-bold">+{earnedPoints} pts</span>
              </div>
            )}

            <div className="flex items-center justify-between text-sm">
              <span className="text-[#525E54]">Subtotal</span>
              <span className="font-display text-lg font-bold text-[#141A15]">
                {formatBRL(total)}
              </span>
            </div>

            <button
              type="button"
              onClick={onCheckout}
              className="w-full rounded-xl bg-[#0F3D1E] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#174E2A]"
            >
              Finalizar pedido
            </button>
          </div>
        </>
      )}
    </div>
  );
}

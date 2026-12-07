import { Award, Minus, Plus, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Product } from '../types/domain';
import { calculateLoyaltyPoints, formatBRL } from '../utils/format';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToBag: (product: Product, quantity: number, notes?: string) => void;
}

export function ProductModal({ product, onClose, onAddToBag }: ProductModalProps) {
  const [quantity, setQuantity] = useState(1);
  const [notes, setNotes] = useState('');

  useEffect(() => {
    setQuantity(1);
    setNotes('');
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const subtotal = product.price * quantity;
  const points = product.hasLoyaltyPoints ? calculateLoyaltyPoints(subtotal) : 0;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/55 p-0 backdrop-blur-[2px] sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        className="animate-modal-in relative flex max-h-[92vh] w-full max-w-lg flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative aspect-[16/10] w-full shrink-0 bg-[#F1F3EF]">
          <img
            src={product.imageUrl}
            alt={product.name}
            className="h-full w-full object-cover"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar detalhes do produto"
            className="absolute right-3.5 top-3.5 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-[#141A15] shadow-md transition hover:bg-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto p-5 sm:p-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-[#E8F1EB] px-2.5 py-0.5 text-xs font-semibold text-[#0F3D1E]">
              {product.categoryLabel}
            </span>
            {product.hasLoyaltyPoints && (
              <span className="inline-flex items-center gap-1 rounded-full border border-[#FDE68A] bg-[#FEF7E0] px-2.5 py-0.5 text-xs font-semibold text-[#92400E]">
                <Award className="h-3.5 w-3.5" />
                +{points} pontos neste item
              </span>
            )}
          </div>

          <div>
            <h2
              id="product-modal-title"
              className="font-display text-xl font-bold text-[#141A15] sm:text-2xl"
            >
              {product.name}
            </h2>
            <p className="font-display mt-1 text-lg font-bold text-[#0F3D1E]">
              {formatBRL(product.price)}
            </p>
          </div>

          <p className="text-sm leading-relaxed text-[#525E54]">{product.description}</p>

          <div>
            <label
              htmlFor="item-notes"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#525E54]"
            >
              Observações (opcional)
            </label>
            <textarea
              id="item-notes"
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Ex.: enviar molho à parte, bem sequinho..."
              className="w-full resize-none rounded-xl border border-[#DCE0DA] bg-[#F8F7F4] px-3.5 py-2.5 text-sm text-[#141A15] placeholder:text-[#7A867C] focus:border-[#0F3D1E] focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-[#E5E7E2] bg-white p-4 sm:px-6">
          <div className="inline-flex items-center gap-2 rounded-xl border border-[#DCE0DA] bg-[#F8F7F4] p-1">
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              aria-label="Diminuir quantidade"
              className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-[#141A15] shadow-2xs transition hover:bg-[#E8F1EB] hover:text-[#0F3D1E]"
            >
              <Minus className="h-4 w-4" />
            </button>
            <span className="min-w-7 text-center text-sm font-bold text-[#141A15]">
              {quantity}
            </span>
            <button
              type="button"
              onClick={() => setQuantity((q) => q + 1)}
              aria-label="Aumentar quantidade"
              className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-[#141A15] shadow-2xs transition hover:bg-[#E8F1EB] hover:text-[#0F3D1E]"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => {
              onAddToBag(product, quantity, notes.trim() || undefined);
              onClose();
            }}
            className="flex-1 rounded-xl bg-[#0F3D1E] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#174E2A]"
          >
            Adicionar · {formatBRL(subtotal)}
          </button>
        </div>
      </div>
    </div>
  );
}

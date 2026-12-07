import { Award, UtensilsCrossed, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Product } from '../types/domain';
import { calculateLoyaltyPoints, formatBRL } from '../utils/format';
import { Badge, Button, ModalSheet, QuantityStepper, Textarea } from './ui';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToBag: (product: Product, quantity: number, notes?: string) => void;
}

export function ProductModal({ product, onClose, onAddToBag }: ProductModalProps) {
  const [quantity, setQuantity] = useState(1);
  const [notes, setNotes] = useState('');
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setQuantity(1);
    setNotes('');
    setImgError(false);
  }, [product?.id]);

  if (!product) return null;

  const subtotal = product.price * quantity;
  const points = product.hasLoyaltyPoints ? calculateLoyaltyPoints(subtotal) : 0;
  const isPackagedItem = product.categoryId === 'bebidas' || product.categoryId === 'doces';

  return (
    <ModalSheet
      isOpen={Boolean(product)}
      onClose={onClose}
      titleId="product-modal-title"
      hideHeader
    >
      <div
        className={`relative aspect-16/10 w-full shrink-0 border-b border-border-subtle ${
          isPackagedItem ? 'bg-surface-card' : 'bg-surface-subtle'
        }`}
      >
        {!imgError ? (
          <img
            src={product.imageUrl}
            alt={product.name}
            onError={() => setImgError(true)}
            className={`h-full w-full ${
              isPackagedItem ? 'object-contain p-5' : 'object-cover'
            }`}
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-ink-muted">
            <UtensilsCrossed className="h-8 w-8" />
            <span className="text-xs font-medium">Foto indisponível</span>
          </div>
        )}

        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar detalhes do produto"
          className="absolute right-3 top-3 flex h-11 w-11 items-center justify-center rounded-full border border-border-subtle bg-surface-card text-ink-primary shadow-card transition-colors duration-150 hover:border-brand hover:text-brand"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="flex-1 space-y-4 overflow-y-auto p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="brand">{product.categoryLabel}</Badge>
          {product.hasLoyaltyPoints && (
            <Badge variant="loyalty">
              <Award className="h-3.5 w-3.5 text-loyalty-gold" />
              +{points} {points === 1 ? 'ponto' : 'pontos'} neste item
            </Badge>
          )}
        </div>

        <div className="flex items-start justify-between gap-4">
          <h2
            id="product-modal-title"
            className="font-display text-xl font-bold text-ink-primary sm:text-2xl"
          >
            {product.name}
          </h2>
          <span className="price-num shrink-0 text-xl font-extrabold text-brand">
            {formatBRL(product.price)}
          </span>
        </div>

        <p className="text-sm leading-relaxed text-ink-secondary">{product.description}</p>

        <Textarea
          id="item-notes"
          label="Alguma observação para o preparo? (opcional)"
          rows={2}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Ex.: mandar molho separado, pastel bem moreninho..."
        />
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-border-subtle bg-surface-page p-4 sm:px-6">
        <QuantityStepper
          quantity={quantity}
          onDecrement={() => setQuantity((q) => Math.max(1, q - 1))}
          onIncrement={() => setQuantity((q) => q + 1)}
          decrementLabel="Diminuir quantidade"
          incrementLabel="Aumentar quantidade"
        />

        <Button
          variant="primary"
          size="lg"
          className="flex-1 justify-between"
          onClick={() => {
            onAddToBag(product, quantity, notes.trim() || undefined);
            onClose();
          }}
        >
          <span>Colocar na sacola</span>
          <span className="price-num font-bold">{formatBRL(subtotal)}</span>
        </Button>
      </div>
    </ModalSheet>
  );
}

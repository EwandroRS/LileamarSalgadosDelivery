import { Award, Heart, Plus, Tag, UtensilsCrossed } from 'lucide-react';
import { useState } from 'react';
import { Product } from '../types/domain';
import { formatBRL } from '../utils/format';
import { Badge, Button, QuantityStepper } from './ui';

interface ProductCardProps {
  product: Product;
  quantityInBag: number;
  isFavorite: boolean;
  onToggleFavorite: (productId: string) => void;
  onSelect: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
  onQuickDecrement: (product: Product) => void;
}

export function ProductCard({
  product,
  quantityInBag,
  isFavorite,
  onToggleFavorite,
  onSelect,
  onQuickAdd,
  onQuickDecrement,
}: ProductCardProps) {
  const [imgError, setImgError] = useState(false);
  const isPromo = Boolean(product.homeSections?.includes('promocoes'));
  const isPackagedItem = product.categoryId === 'bebidas' || product.categoryId === 'doces';

  const cardBorderClass = isPromo
    ? 'border-brand ring-1 ring-brand/15'
    : quantityInBag > 0
      ? 'border-brand-border'
      : 'border-border-subtle hover:border-border-strong';

  return (
    <article
      className={`flex flex-col overflow-hidden rounded-card border bg-surface-card shadow-card transition-colors duration-150 ${cardBorderClass}`}
    >
      <div
        className={`relative aspect-4/3 w-full overflow-hidden border-b border-border-subtle ${
          isPackagedItem ? 'bg-surface-card' : 'bg-surface-subtle'
        }`}
      >
        <button
          type="button"
          onClick={() => onSelect(product)}
          className="h-full w-full text-left"
        >
          {!imgError ? (
            <img
              src={product.imageUrl}
              alt={product.name}
              loading="lazy"
              onError={() => setImgError(true)}
              className={`h-full w-full ${
                isPackagedItem ? 'object-contain p-3' : 'object-cover'
              }`}
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-1.5 bg-surface-subtle px-3 text-center text-ink-muted">
              <UtensilsCrossed className="h-6 w-6" />
              <span className="text-xs font-medium">{product.categoryLabel}</span>
            </div>
          )}
        </button>

        <div className="pointer-events-none absolute left-2.5 top-2.5 flex flex-wrap gap-1.5 pr-12">
          {isPromo && (
            <Badge variant="brandSolid">
              <Tag className="h-3 w-3" />
              Oferta
            </Badge>
          )}
          {product.hasLoyaltyPoints && (
            <Badge variant="loyalty">
              <Award className="h-3 w-3 text-loyalty-gold" />
              +{Math.floor(product.price)} pts
            </Badge>
          )}
        </div>

        <button
          type="button"
          onClick={() => onToggleFavorite(product.id)}
          aria-label={
            isFavorite ? `Remover ${product.name} dos favoritos` : `Salvar ${product.name} nos favoritos`
          }
          className={`absolute right-2 top-2 flex h-10 w-10 items-center justify-center rounded-full border transition-colors duration-150 ${
            isFavorite
              ? 'border-brand bg-brand text-ink-inverse'
              : 'border-border-subtle bg-surface-card text-ink-secondary hover:border-brand hover:text-brand'
          }`}
        >
          <Heart className={`h-4 w-4 ${isFavorite ? 'fill-current' : ''}`} />
        </button>
      </div>

      <div className="flex flex-1 flex-col justify-between p-3.5 sm:p-4">
        <button
          type="button"
          onClick={() => onSelect(product)}
          className="text-left"
        >
          <h3 className="font-display line-clamp-2 text-sm font-bold leading-snug text-ink-primary sm:text-base">
            {product.name}
          </h3>
          {!isPackagedItem && (
            <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-ink-secondary">
              {product.description}
            </p>
          )}
        </button>

        <div className="mt-3 flex flex-col gap-2.5 pt-1 sm:mt-4 sm:flex-row sm:items-center sm:justify-between">
          <span className="price-num text-base font-extrabold text-brand">
            {formatBRL(product.price)}
          </span>

          {quantityInBag > 0 ? (
            <QuantityStepper
              quantity={quantityInBag}
              onDecrement={() => onQuickDecrement(product)}
              onIncrement={() => onQuickAdd(product)}
              decrementLabel={`Remover uma unidade de ${product.name}`}
              incrementLabel={`Adicionar mais uma unidade de ${product.name}`}
              size="compact"
              fullWidthMobile
            />
          ) : (
            <Button
              variant="primary"
              size="sm"
              onClick={() => onQuickAdd(product)}
              aria-label={`Adicionar ${product.name} à sacola`}
              className="w-full sm:w-auto"
            >
              <Plus className="h-3.5 w-3.5" />
              Adicionar
            </Button>
          )}
        </div>
      </div>
    </article>
  );
}

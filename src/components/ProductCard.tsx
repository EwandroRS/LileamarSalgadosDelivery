import { Award, Minus, Plus, Tag, UtensilsCrossed } from 'lucide-react';
import { useState } from 'react';
import { Product } from '../types/domain';
import { formatBRL } from '../utils/format';

interface ProductCardProps {
  product: Product;
  quantityInBag: number;
  onSelect: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
  onQuickDecrement: (product: Product) => void;
}

export function ProductCard({
  product,
  quantityInBag,
  onSelect,
  onQuickAdd,
  onQuickDecrement,
}: ProductCardProps) {
  const [imgError, setImgError] = useState(false);
  const isPromo = product.homeSections?.includes('promocoes');

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#E5E7E2] bg-white transition-all duration-200 hover:border-[#C5D1C8] hover:shadow-md">
      <button
        type="button"
        onClick={() => onSelect(product)}
        className="relative aspect-[4/3] w-full overflow-hidden bg-[#F1F3EF] text-left focus:outline-none"
      >
        {!imgError ? (
          <img
            src={product.imageUrl}
            alt={product.name}
            loading="lazy"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-[#8C988E]">
            <UtensilsCrossed className="h-8 w-8" />
          </div>
        )}

        <div className="absolute left-2.5 top-2.5 flex flex-wrap gap-1.5">
          {isPromo && (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#0F3D1E] px-2.5 py-1 text-[11px] font-semibold text-white shadow-xs">
              <Tag className="h-3 w-3" />
              Oferta
            </span>
          )}
          {product.hasLoyaltyPoints && (
            <span className="inline-flex items-center gap-1 rounded-full border border-[#FDE68A] bg-[#FEF7E0] px-2.5 py-1 text-[11px] font-semibold text-[#92400E] shadow-xs">
              <Award className="h-3 w-3" />
              +{Math.floor(product.price)} pts
            </span>
          )}
        </div>
      </button>

      <div className="flex flex-1 flex-col justify-between p-3 sm:p-4">
        <button
          type="button"
          onClick={() => onSelect(product)}
          className="text-left focus:outline-none"
        >
          <h3 className="font-display line-clamp-2 text-[14px] font-bold leading-snug text-[#141A15] group-hover:text-[#0F3D1E] sm:text-[15px]">
            {product.name}
          </h3>
          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#525E54]">
            {product.description}
          </p>
        </button>

        <div className="mt-3.5 flex flex-col gap-2 pt-1 sm:mt-4 sm:flex-row sm:items-center sm:justify-between">
          <span className="font-display text-sm font-bold text-[#0F3D1E] sm:text-base">
            {formatBRL(product.price)}
          </span>

          {quantityInBag > 0 ? (
            <div className="inline-flex w-full items-center justify-between gap-1 rounded-xl border border-[#0F3D1E]/20 bg-[#E8F1EB] p-1 sm:w-auto sm:justify-start">
              <button
                type="button"
                onClick={() => onQuickDecrement(product)}
                aria-label={`Remover uma unidade de ${product.name}`}
                className="flex h-7 w-7 items-center justify-center rounded-lg bg-white text-[#0F3D1E] shadow-2xs transition hover:bg-[#0F3D1E] hover:text-white"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="min-w-6 text-center text-xs font-bold text-[#0F3D1E]">
                {quantityInBag}
              </span>
              <button
                type="button"
                onClick={() => onQuickAdd(product)}
                aria-label={`Adicionar mais uma unidade de ${product.name}`}
                className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#0F3D1E] text-white transition hover:bg-[#174E2A]"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => onQuickAdd(product)}
              aria-label={`Adicionar ${product.name} à sacola`}
              className="inline-flex h-8 w-full items-center justify-center gap-1.5 rounded-xl bg-[#0F3D1E] px-3 text-xs font-semibold text-white transition hover:bg-[#174E2A] sm:h-9 sm:w-auto"
            >
              <Plus className="h-3.5 w-3.5" />
              Adicionar
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

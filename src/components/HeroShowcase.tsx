import { Award, Flame } from 'lucide-react';
import { useMemo } from 'react';
import { Product } from '../types/domain';
import { formatBRL } from '../utils/format';
import { Badge, Button } from './ui';

interface HeroShowcaseProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
  onExploreSalgados: () => void;
  onFilterLoyalty: () => void;
}

export function HeroShowcase({
  products,
  onSelectProduct,
  onExploreSalgados,
  onFilterLoyalty,
}: HeroShowcaseProps) {
  const featuredItems = useMemo(() => {
    const ids = [
      'pastel-carne',
      'coxinha-de-frango-com-catupiry',
      'pastel-chocolate',
      'pastel-queijo',
    ];
    return ids
      .map((id) => products.find((p) => p.id === id))
      .filter((p): p is Product => Boolean(p));
  }, [products]);

  const [spotlight, ...secondaryItems] = featuredItems;

  return (
    <section className="overflow-hidden rounded-card border border-border-subtle bg-surface-card shadow-card">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Foto protagonista (carro-chefe) */}
        {spotlight && (
          <button
            type="button"
            onClick={() => onSelectProduct(spotlight)}
            className="group relative flex min-h-56 flex-col justify-end overflow-hidden bg-surface-subtle text-left sm:min-h-64 lg:col-span-5"
          >
            <img
              src={spotlight.imageUrl}
              alt={spotlight.name}
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="relative border-t border-ink-inverse/15 bg-ink-primary/75 px-4 py-3 text-ink-inverse">
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <span className="block text-xs font-medium text-brand-on-dark">
                    Destaque da casa
                  </span>
                  <p className="font-display truncate text-base font-bold">{spotlight.name}</p>
                </div>
                <span className="price-num shrink-0 rounded-control bg-surface-card px-2.5 py-1 text-sm font-bold text-brand">
                  {formatBRL(spotlight.price)}
                </span>
              </div>
            </div>
          </button>
        )}

        {/* Chamada direta + atalhos rápidos de pedido */}
        <div className="flex flex-col justify-between gap-5 p-5 sm:p-6 lg:col-span-7">
          <div className="space-y-2.5">
            <Badge variant="brand">
              <Flame className="h-3.5 w-3.5 shrink-0" />
              Fritos e assados na hora
            </Badge>

            <h1 className="font-display text-xl font-extrabold tracking-tight text-ink-primary sm:text-2xl">
              Salgados quentinhos, massa crocante e recheio farto
            </h1>

            <p className="text-sm leading-relaxed text-ink-secondary">
              Escolha seus favoritos e feche o pedido em segundos, sem precisar criar senha.
            </p>

            <div className="flex flex-wrap gap-2.5 pt-1">
              <Button variant="primary" onClick={onExploreSalgados}>
                Ver salgados fritos
              </Button>
              <Button variant="secondary" onClick={onFilterLoyalty}>
                <Award className="h-4 w-4 text-loyalty-gold" />
                Itens que pontuam
              </Button>
            </div>
          </div>

          {secondaryItems.length > 0 && (
            <div className="border-t border-border-subtle pt-4">
              <p className="mb-2.5 text-xs font-semibold text-ink-secondary">
                Saem toda hora no balcão
              </p>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                {secondaryItems.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onSelectProduct(item)}
                    className="flex min-h-14 items-center gap-2.5 rounded-control border border-border-subtle bg-surface-page p-2 text-left transition-colors duration-150 hover:border-brand"
                  >
                    <img
                      src={item.imageUrl}
                      alt={item.name}
                      className="h-12 w-12 shrink-0 rounded-control bg-surface-subtle object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="line-clamp-1 text-xs font-semibold text-ink-primary">
                        {item.name}
                      </p>
                      <p className="price-num mt-0.5 text-xs font-bold text-brand">
                        {formatBRL(item.price)}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

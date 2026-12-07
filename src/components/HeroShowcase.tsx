import { Flame, Tag } from 'lucide-react';
import { useMemo } from 'react';
import { Product } from '../types/domain';
import { formatBRL } from '../utils/format';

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

  return (
    <section className="animate-fade-up overflow-hidden rounded-2xl border border-[#E5E7E2] bg-white p-5 shadow-2xs sm:p-6">
      <div className="grid grid-cols-1 items-center gap-6 xl:grid-cols-[1fr_1.15fr]">
        <div className="space-y-3">
          <span className="inline-flex w-fit items-center gap-1.5 whitespace-nowrap rounded-full bg-[#E8F1EB] px-3 py-1 text-xs font-semibold text-[#0F3D1E]">
            <Flame className="h-3.5 w-3.5 shrink-0" />
            Preparados na hora
          </span>

          <h1 className="font-display text-2xl font-extrabold tracking-tight text-[#141A15] sm:text-3xl">
            Salgados crocantes, recheados e quentinhos
          </h1>

          <p className="max-w-xl text-sm leading-relaxed text-[#525E54]">
            Monte sua sacola sem cadastro prévio e informe seu CPF somente no fechamento do
            pedido para acumular pontos.
          </p>

          <div className="flex flex-wrap gap-2.5 pt-1">
            <button
              type="button"
              onClick={onExploreSalgados}
              className="rounded-xl bg-[#0F3D1E] px-4 py-2.5 text-xs font-semibold text-white transition-all hover:bg-[#174E2A] active:scale-95"
            >
              Explorar Salgados Fritos
            </button>
            <button
              type="button"
              onClick={onFilterLoyalty}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#DCE0DA] bg-[#F8F7F4] px-3.5 py-2.5 text-xs font-semibold text-[#141A15] transition-all hover:border-[#0F3D1E] active:scale-95"
            >
              <Tag className="h-3.5 w-3.5 text-[#0F3D1E]" />
              Itens com pontos
            </button>
          </div>
        </div>

        {featuredItems.length > 0 && (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {featuredItems.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectProduct(item)}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#E5E7E2] bg-[#FAF9F6] text-left transition-all duration-300 hover:-translate-y-1 hover:border-[#0F3D1E]/40 hover:shadow-md"
                style={{ animationDelay: `${idx * 65}ms` }}
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#F1F3EF]">
                  <img
                    src={item.imageUrl}
                    alt={item.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="p-2.5">
                  <p className="line-clamp-1 text-xs font-bold text-[#141A15]">
                    {item.name}
                  </p>
                  <p className="mt-0.5 text-xs font-semibold text-[#0F3D1E]">
                    {formatBRL(item.price)}
                  </p>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

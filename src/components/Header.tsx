import {
  Award,
  ClipboardList,
  Heart,
  MapPin,
  Search,
  ShoppingBag,
  Store,
  User,
  X,
} from 'lucide-react';
import { useEffect, useRef } from 'react';
import { BRAND_ASSETS } from '../data/catalogSnapshot';
import { CustomerProfile } from '../types/domain';
import { SegmentedControl, SegmentOption } from './ui';

export type ActiveTab = 'cardapio' | 'pedidos' | 'conta';

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  activeTab: ActiveTab;
  onTabChange: (tab: ActiveTab) => void;
  onOpenLoyalty: () => void;
  onOpenMobileBag: () => void;
  bagCount: number;
  favoritesCount: number;
  onSelectFavorites: () => void;
  deliveryMode: 'entrega' | 'retirada';
  onDeliveryModeChange: (mode: 'entrega' | 'retirada') => void;
  customer: CustomerProfile | null;
}

const DELIVERY_OPTIONS: readonly SegmentOption<'entrega' | 'retirada'>[] = [
  { id: 'entrega', label: 'Entrega', icon: <MapPin className="h-3.5 w-3.5" /> },
  { id: 'retirada', label: 'Retirada', icon: <Store className="h-3.5 w-3.5" /> },
];

export function Header({
  searchQuery,
  onSearchChange,
  activeTab,
  onTabChange,
  onOpenLoyalty,
  onOpenMobileBag,
  bagCount,
  favoritesCount,
  onSelectFavorites,
  deliveryMode,
  onDeliveryModeChange,
  customer,
}: HeaderProps) {
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;

    const syncHeaderHeight = () => {
      const height = Math.ceil(el.getBoundingClientRect().height);
      if (height > 0) {
        document.documentElement.style.setProperty('--header-h', `${height}px`);
      }
    };

    syncHeaderHeight();
    const observer = new ResizeObserver(syncHeaderHeight);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-header border-b border-brand-hover bg-brand text-ink-inverse"
    >
      {/* Faixa utilitária desktop */}
      <div className="hidden border-b border-ink-inverse/10 bg-brand-dark lg:block">
        <div className="mx-auto flex max-w-container items-center justify-between px-6 py-1.5 text-xs text-brand-on-dark lg:px-8">
          <div className="flex items-center gap-3">
            <span className="font-medium text-ink-inverse">Como prefere receber:</span>
            <SegmentedControl
              ariaLabel="Modalidade do pedido"
              options={DELIVERY_OPTIONS}
              value={deliveryMode}
              onChange={onDeliveryModeChange}
              surface="onDark"
              size="sm"
            />
          </div>

          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={onOpenLoyalty}
              className="inline-flex min-h-9 items-center gap-1.5 font-medium text-loyalty-accent transition-colors duration-150 hover:underline"
            >
              <Award className="h-3.5 w-3.5" />
              <span>Fidelidade: R$ 1,00 = 1 ponto nos salgados</span>
            </button>
            <button
              type="button"
              onClick={onSelectFavorites}
              className="inline-flex min-h-9 items-center gap-1.5 font-medium text-brand-on-dark transition-colors duration-150 hover:text-ink-inverse"
            >
              <Heart className="h-3.5 w-3.5" />
              <span>Favoritos ({favoritesCount})</span>
            </button>
          </div>
        </div>
      </div>

      {/* Barra principal */}
      <div className="mx-auto flex max-w-container flex-col gap-2 px-4 py-2 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:gap-6 lg:px-8 lg:py-3">
        <div className="flex items-center justify-between gap-2.5">
          <button
            type="button"
            onClick={() => onTabChange('cardapio')}
            className="flex min-h-11 min-w-0 items-center gap-2.5 rounded-control text-left sm:gap-3"
          >
            <img
              src={BRAND_ASSETS.logoUrl}
              alt={BRAND_ASSETS.storeName}
              className="h-8 w-auto shrink-0 object-contain sm:h-12"
            />

            <div className="min-w-0">
              <span className="font-display block text-sm font-extrabold tracking-tight text-ink-inverse leading-tight sm:text-lg">
                {BRAND_ASSETS.storeName}
              </span>
              <span className="mt-0.5 block truncate text-xs text-brand-on-dark">
                {customer ? (
                  <>
                    Olá, {customer.name.split(' ')[0]} ·{' '}
                    <span className="font-semibold text-loyalty-accent">
                      {customer.loyaltyPoints} pts
                    </span>
                  </>
                ) : (
                  'Fritos e assados na hora'
                )}
              </span>
            </div>
          </button>

          <div className="flex shrink-0 items-center gap-2 lg:hidden">
            <button
              type="button"
              onClick={onOpenLoyalty}
              aria-label="Programa de fidelidade"
              className="flex h-11 w-11 items-center justify-center rounded-control border border-loyalty-accent/30 bg-brand-dark text-loyalty-accent transition-colors duration-150 hover:bg-brand-hover"
            >
              <Award className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={onOpenMobileBag}
              aria-label="Abrir sacola"
              className="relative flex h-11 w-11 items-center justify-center rounded-control border border-ink-inverse/15 bg-brand-dark text-ink-inverse transition-colors duration-150 hover:bg-brand-hover"
            >
              <ShoppingBag className="h-5 w-5" />
              {bagCount > 0 && (
                <span className="price-num absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-surface-card px-1 text-xs font-bold text-brand shadow-card">
                  {bagCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Busca + Seletor compacto de modalidade no mobile */}
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center lg:max-w-lg lg:flex-1">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
            <input
              type="search"
              aria-label="Buscar no cardápio"
              value={searchQuery}
              onChange={(e) => {
                onSearchChange(e.target.value);
                if (activeTab !== 'cardapio') onTabChange('cardapio');
              }}
              placeholder="Buscar coxinha, pastel, bebida..."
              className="min-h-11 w-full rounded-control border border-transparent bg-surface-card py-2.5 pl-10 pr-11 text-sm text-ink-primary placeholder:text-ink-muted transition-colors duration-150 focus:border-brand-border focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Limpar busca"
                className="absolute right-1 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-control text-ink-secondary hover:bg-surface-subtle hover:text-ink-primary"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="lg:hidden">
            <SegmentedControl
              ariaLabel="Como prefere receber seu pedido"
              options={DELIVERY_OPTIONS}
              value={deliveryMode}
              onChange={onDeliveryModeChange}
              surface="onDark"
              size="sm"
              fullWidth
            />
          </div>
        </div>

        <nav className="hidden shrink-0 items-center gap-1.5 lg:flex" aria-label="Navegação principal">
          <button
            type="button"
            onClick={() => onTabChange('cardapio')}
            className={`min-h-11 rounded-control px-4 py-2 text-sm font-semibold transition-colors duration-150 ${
              activeTab === 'cardapio'
                ? 'bg-surface-card text-brand'
                : 'text-brand-on-dark hover:bg-brand-hover hover:text-ink-inverse'
            }`}
          >
            Cardápio
          </button>
          <button
            type="button"
            onClick={() => onTabChange('pedidos')}
            className={`flex min-h-11 items-center gap-1.5 rounded-control px-4 py-2 text-sm font-semibold transition-colors duration-150 ${
              activeTab === 'pedidos'
                ? 'bg-surface-card text-brand'
                : 'text-brand-on-dark hover:bg-brand-hover hover:text-ink-inverse'
            }`}
          >
            <ClipboardList className="h-4 w-4" />
            Pedidos
          </button>
          <button
            type="button"
            onClick={() => onTabChange('conta')}
            className={`flex min-h-11 items-center gap-1.5 rounded-control px-4 py-2 text-sm font-semibold transition-colors duration-150 ${
              activeTab === 'conta'
                ? 'bg-surface-card text-brand'
                : 'text-brand-on-dark hover:bg-brand-hover hover:text-ink-inverse'
            }`}
          >
            <User className="h-4 w-4" />
            {customer ? 'Minha conta' : 'Entrar'}
          </button>
        </nav>
      </div>
    </header>
  );
}

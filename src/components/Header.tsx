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
import { BRAND_ASSETS } from '../data/catalogSnapshot';
import { CustomerProfile } from '../types/domain';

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
  return (
    <header className="sticky top-0 z-30 bg-gradient-to-b from-[#0C3319] via-[#0F3D1E] to-[#134A25] text-white shadow-md">
      {/* Faixa superior exclusiva para desktop */}
      <div className="hidden border-b border-white/10 bg-[#092813] lg:block">
        <div className="mx-auto flex max-w-[1600px] items-center justify-between px-6 py-1.5 text-xs text-[#C6DFCD] lg:px-8">
          <div className="flex items-center gap-4">
            <span className="font-medium text-white">Modalidade do pedido:</span>
            <div className="inline-flex rounded-lg bg-white/10 p-0.5">
              <button
                type="button"
                onClick={() => onDeliveryModeChange('entrega')}
                className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[11px] font-semibold transition ${
                  deliveryMode === 'entrega'
                    ? 'bg-[#FDE68A] text-[#0F3D1E]'
                    : 'text-[#DCEAE0] hover:text-white'
                }`}
              >
                <MapPin className="h-3 w-3" />
                Entrega
              </button>
              <button
                type="button"
                onClick={() => onDeliveryModeChange('retirada')}
                className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[11px] font-semibold transition ${
                  deliveryMode === 'retirada'
                    ? 'bg-[#FDE68A] text-[#0F3D1E]'
                    : 'text-[#DCEAE0] hover:text-white'
                }`}
              >
                <Store className="h-3 w-3" />
                Retirada no balcão
              </button>
            </div>
          </div>

          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={onOpenLoyalty}
              className="inline-flex items-center gap-1.5 text-[#FDE68A] transition hover:underline"
            >
              <Award className="h-3.5 w-3.5" />
              <span>Fidelidade: R$ 1,00 = 1 ponto nos salgados</span>
            </button>
            <button
              type="button"
              onClick={onSelectFavorites}
              className="inline-flex items-center gap-1.5 text-[#DCEAE0] transition hover:text-white"
            >
              <Heart className="h-3.5 w-3.5 text-[#FDE68A]" />
              <span>Favoritos ({favoritesCount})</span>
            </button>
          </div>
        </div>
      </div>

      {/* Barra principal */}
      <div className="mx-auto flex max-w-[1600px] flex-col gap-3 px-4 py-2.5 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:gap-6 lg:px-8 lg:py-2.5">
        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onTabChange('cardapio')}
            className="group flex items-center gap-3.5 text-left focus:outline-none"
          >
            {/* Logo recortada sem fundo, solta e com flutuação suave */}
            <div className="relative flex items-center justify-center">
              <div className="pointer-events-none absolute inset-0 rounded-full bg-[#FDE68A]/20 blur-xl transition-opacity duration-300 group-hover:bg-[#FDE68A]/35" />
              <img
                src={BRAND_ASSETS.logoUrl}
                alt={BRAND_ASSETS.storeName}
                className="animate-float-gentle relative h-12 w-auto object-contain drop-shadow-[0_6px_14px_rgba(0,0,0,0.35)] transition-transform duration-300 group-hover:scale-105 sm:h-14 lg:h-16"
              />
            </div>

            <div>
              <span className="font-display block text-lg font-extrabold tracking-tight text-white leading-tight sm:text-xl">
                {BRAND_ASSETS.storeName}
              </span>
              <span className="mt-0.5 block text-xs text-[#B7D4C0]">
                {customer
                  ? `Olá, ${customer.name.split(' ')[0]} · ${customer.loyaltyPoints} pontos`
                  : 'Salgados fritos e assados na hora'}
              </span>
            </div>
          </button>

          <div className="flex items-center gap-2 lg:hidden">
            <button
              type="button"
              onClick={onOpenLoyalty}
              aria-label="Programa de fidelidade"
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-[#FDE68A] transition hover:bg-white/20"
            >
              <Award className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={onOpenMobileBag}
              aria-label="Abrir sacola"
              className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-white transition hover:bg-white/20"
            >
              <ShoppingBag className="h-5 w-5" />
              {bagCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#D97706] px-1 text-[11px] font-bold text-white">
                  {bagCount}
                </span>
              )}
            </button>
          </div>
        </div>

        <div className="relative flex-1 lg:max-w-lg">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#525E54]" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => {
              onSearchChange(e.target.value);
              if (activeTab !== 'cardapio') onTabChange('cardapio');
            }}
            placeholder="Buscar coxinha, pastel, refrigerante ou doce..."
            className="w-full rounded-2xl bg-white py-2.5 pl-10 pr-9 text-sm text-[#141A15] shadow-xs placeholder:text-[#6B776D] focus:outline-none focus:ring-2 focus:ring-[#FDE68A]"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Limpar busca"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-[#525E54] hover:bg-[#F1F3EF]"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <nav className="hidden items-center gap-1.5 lg:flex" aria-label="Navegação principal">
          <button
            type="button"
            onClick={() => onTabChange('cardapio')}
            className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${
              activeTab === 'cardapio'
                ? 'bg-white text-[#0F3D1E] shadow-xs'
                : 'text-[#DCEAE0] hover:bg-white/10 hover:text-white'
            }`}
          >
            Cardápio
          </button>
          <button
            type="button"
            onClick={() => onTabChange('pedidos')}
            className={`flex items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-semibold transition ${
              activeTab === 'pedidos'
                ? 'bg-white text-[#0F3D1E] shadow-xs'
                : 'text-[#DCEAE0] hover:bg-white/10 hover:text-white'
            }`}
          >
            <ClipboardList className="h-4 w-4" />
            Pedidos
          </button>
          <button
            type="button"
            onClick={() => onTabChange('conta')}
            className={`flex items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-semibold transition ${
              activeTab === 'conta'
                ? 'bg-white text-[#0F3D1E] shadow-xs'
                : 'text-[#DCEAE0] hover:bg-white/10 hover:text-white'
            }`}
          >
            <User className="h-4 w-4" />
            {customer ? 'Minha Conta' : 'Entrar'}
          </button>
        </nav>
      </div>
    </header>
  );
}

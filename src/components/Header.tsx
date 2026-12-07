import { Award, ClipboardList, Search, ShoppingBag, User, X } from 'lucide-react';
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
  customer,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-[#0B2E16] bg-[#0F3D1E] text-white shadow-sm">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:gap-6">
        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onTabChange('cardapio')}
            className="flex items-center gap-3 text-left focus:outline-none"
          >
            <div className="h-11 w-11 shrink-0 overflow-hidden rounded-xl border border-white/15 bg-[#0F3D1E] p-0.5">
              <img
                src={BRAND_ASSETS.logoUrl}
                alt={BRAND_ASSETS.storeName}
                className="h-full w-full rounded-lg object-cover"
              />
            </div>
            <div>
              <span className="font-display block text-lg font-bold tracking-tight text-white leading-tight">
                {BRAND_ASSETS.storeName}
              </span>
              <span className="block text-xs text-[#B7D4C0]">
                {customer
                  ? `Olá, ${customer.name.split(' ')[0]} · ${customer.loyaltyPoints} pts`
                  : 'Cardápio digital e delivery'}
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

        <div className="relative flex-1 lg:max-w-md">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#525E54]" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => {
              onSearchChange(e.target.value);
              if (activeTab !== 'cardapio') onTabChange('cardapio');
            }}
            placeholder="Pesquisar salgados, bebidas ou doces..."
            className="w-full rounded-xl bg-white py-2.5 pl-10 pr-9 text-sm text-[#141A15] placeholder:text-[#6B776D] focus:outline-none focus:ring-2 focus:ring-[#FDE68A]"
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
            className={`rounded-xl px-3.5 py-2 text-sm font-medium transition ${
              activeTab === 'cardapio'
                ? 'bg-white text-[#0F3D1E]'
                : 'text-[#DCEAE0] hover:bg-white/10 hover:text-white'
            }`}
          >
            Cardápio
          </button>
          <button
            type="button"
            onClick={onOpenLoyalty}
            className="flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-sm font-medium text-[#FDE68A] transition hover:bg-white/10"
          >
            <Award className="h-4 w-4" />
            Fidelidade
          </button>
          <button
            type="button"
            onClick={() => onTabChange('pedidos')}
            className={`flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-sm font-medium transition ${
              activeTab === 'pedidos'
                ? 'bg-white text-[#0F3D1E]'
                : 'text-[#DCEAE0] hover:bg-white/10 hover:text-white'
            }`}
          >
            <ClipboardList className="h-4 w-4" />
            Pedidos
          </button>
          <button
            type="button"
            onClick={() => onTabChange('conta')}
            className={`flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-sm font-medium transition ${
              activeTab === 'conta'
                ? 'bg-white text-[#0F3D1E]'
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

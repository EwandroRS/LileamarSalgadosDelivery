import {
  ArrowUpDown,
  Award,
  CheckCircle2,
  ClipboardList,
  Heart,
  Home,
  Search,
  ShoppingBag,
  User,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { BagPanel } from './components/BagPanel';
import { CheckoutModal } from './components/CheckoutModal';
import { ActiveTab, Header } from './components/Header';
import { HeroShowcase } from './components/HeroShowcase';
import { LoyaltyBanner } from './components/LoyaltyBanner';
import { LoyaltyModal } from './components/LoyaltyModal';
import { AccountView, OrdersView } from './components/OrdersAndAccountView';
import { ProductCard } from './components/ProductCard';
import { ProductModal } from './components/ProductModal';
import { SplashScreen } from './components/SplashScreen';
import { Button, Chip, EmptyState, ModalSheet } from './components/ui';
import { BRAND_ASSETS, CATEGORIES } from './data/catalogSnapshot';
import { catalogService, customerService, orderService } from './services';
import { CartItem, CategoryId, CustomerProfile, OrderRecord, Product } from './types/domain';
import { formatBRL } from './utils/format';

const BAG_STORAGE_KEY = 'lileamar_bag_v1';
const FAVORITES_STORAGE_KEY = 'lileamar_favorites_v1';
const SESSION_CPF_KEY = 'lileamar_session_cpf_v1';

type SortOption = 'relevancia' | 'menor-preco' | 'maior-preco';
type DesktopFilterCategory = CategoryId | 'favoritos';

export function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [activeTab, setActiveTab] = useState<ActiveTab>('cardapio');
  const [activeCategory, setActiveCategory] = useState<DesktopFilterCategory>('inicio');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('relevancia');
  const [onlyLoyalty, setOnlyLoyalty] = useState(false);
  const [deliveryMode, setDeliveryMode] = useState<'entrega' | 'retirada'>('entrega');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [loyaltyOpen, setLoyaltyOpen] = useState(false);
  const [mobileBagOpen, setMobileBagOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [bag, setBag] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(BAG_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as CartItem[]) : [];
    } catch {
      return [];
    }
  });

  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(FAVORITES_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [customer, setCustomer] = useState<CustomerProfile | null>(null);
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const mainRef = useRef<HTMLElement>(null);

  const revealContentBelowHeader = () => {
    const mainEl = mainRef.current;
    if (!mainEl) return;
    const headerHeight =
      parseFloat(
        getComputedStyle(document.documentElement).getPropertyValue('--header-h')
      ) || 0;
    const mainTop = mainEl.getBoundingClientRect().top + window.scrollY;
    const targetTop = Math.max(0, mainTop - headerHeight);
    if (window.scrollY > targetTop + 8) {
      window.scrollTo({ top: targetTop });
    }
  };

  const selectCategory = (categoryId: DesktopFilterCategory) => {
    setSearchQuery('');
    setActiveCategory(categoryId);
    revealContentBelowHeader();
  };

  const selectTab = (tab: ActiveTab) => {
    setActiveTab(tab);
    revealContentBelowHeader();
  };

  useEffect(() => {
    catalogService.listProducts().then(setProducts);
  }, []);

  useEffect(() => {
    const savedCpf = localStorage.getItem(SESSION_CPF_KEY);
    if (!savedCpf) return;
    customerService.findByCPF(savedCpf).then((profile) => {
      if (profile) {
        setCustomer(profile);
        orderService.listByCPF(profile.cpf).then(setOrders);
      }
    });
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(BAG_STORAGE_KEY, JSON.stringify(bag));
    } catch {
      // Ignora erro de armazenamento
    }
  }, [bag]);

  useEffect(() => {
    try {
      localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favorites));
    } catch {
      // Ignora erro de armazenamento
    }
  }, [favorites]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const showToast = (msg: string) => setToastMessage(msg);

  const toggleFavorite = (productId: string) => {
    setFavorites((prev) => {
      const exists = prev.includes(productId);
      showToast(exists ? 'Removido dos seus favoritos' : 'Salvo nos seus favoritos');
      return exists ? prev.filter((id) => id !== productId) : [...prev, productId];
    });
  };

  const bagQuantityByProductId = useMemo(() => {
    const counts = new Map<string, number>();
    for (const item of bag) {
      counts.set(item.product.id, (counts.get(item.product.id) ?? 0) + item.quantity);
    }
    return counts;
  }, [bag]);

  const totalBagItems = useMemo(
    () => bag.reduce((acc, item) => acc + item.quantity, 0),
    [bag]
  );

  const totalBagPrice = useMemo(
    () => bag.reduce((acc, item) => acc + item.product.price * item.quantity, 0),
    [bag]
  );

  const addToBag = (product: Product, quantity = 1, notes?: string) => {
    setBag((prev) => {
      const idx = prev.findIndex(
        (item) => item.product.id === product.id && (item.notes ?? '') === (notes ?? '')
      );
      if (idx >= 0) {
        return prev.map((item, i) =>
          i === idx ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [...prev, { product, quantity, notes }];
    });
    showToast(`${product.name} na sacola`);
  };

  const incrementBagItem = (productId: string, notes?: string) => {
    setBag((prev) =>
      prev.map((item) =>
        item.product.id === productId && (item.notes ?? '') === (notes ?? '')
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  const decrementBagItem = (productId: string, notes?: string) => {
    setBag((prev) =>
      prev
        .map((item) =>
          item.product.id === productId && (item.notes ?? '') === (notes ?? '')
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const quickDecrementProduct = (product: Product) => {
    setBag((prev) => {
      const idx = [...prev].reverse().findIndex((item) => item.product.id === product.id);
      if (idx === -1) return prev;
      const realIndex = prev.length - 1 - idx;
      return prev
        .map((item, i) => (i === realIndex ? { ...item, quantity: item.quantity - 1 } : item))
        .filter((item) => item.quantity > 0);
    });
  };

  const handleRepeatOrder = (order: OrderRecord) => {
    setBag(order.items);
    setActiveTab('cardapio');
    showToast(`Itens do pedido #${order.id} colocados na sacola`);
  };

  const handleAuthenticate = async (cpf: string, name: string) => {
    const profile = await customerService.upsertByCPF(cpf, name);
    localStorage.setItem(SESSION_CPF_KEY, profile.cpf);
    setCustomer(profile);
    const history = await orderService.listByCPF(profile.cpf);
    setOrders(history);
  };

  const handleLogout = () => {
    localStorage.removeItem(SESSION_CPF_KEY);
    setCustomer(null);
    setOrders([]);
  };

  const handleCreateOrder = async (payload: {
    cpf: string;
    name: string;
    deliveryType: 'retirada' | 'entrega';
    address?: string;
    paymentMethod: 'pix' | 'cartao' | 'dinheiro';
  }): Promise<OrderRecord> => {
    const profile = await customerService.upsertByCPF(payload.cpf, payload.name);
    localStorage.setItem(SESSION_CPF_KEY, profile.cpf);

    const eligibleSubtotal = bag.reduce(
      (acc, item) =>
        item.product.hasLoyaltyPoints ? acc + item.product.price * item.quantity : acc,
      0
    );
    const pointsEarned = Math.floor(eligibleSubtotal);

    const created = await orderService.createOrder(profile.cpf, {
      items: bag,
      total: totalBagPrice,
      pointsEarned,
      deliveryType: payload.deliveryType,
      address: payload.address,
      paymentMethod: payload.paymentMethod,
    });

    const refreshedProfile = await customerService.findByCPF(profile.cpf);
    setCustomer(refreshedProfile ?? profile);
    const history = await orderService.listByCPF(profile.cpf);
    setOrders(history);
    setBag([]);
    return created;
  };

  const categoryCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const p of products) {
      counts.set(p.categoryId, (counts.get(p.categoryId) ?? 0) + 1);
    }
    return counts;
  }, [products]);

  const bagSuggestions = useMemo(() => {
    if (bag.length === 0) return [];
    const inBagIds = new Set(bag.map((i) => i.product.id));
    const preferredIds = ['molho-de-alho-30ml', 'molho-de-pimenta-30ml', 'coca-cola-lata-350ml'];
    return preferredIds
      .map((id) => products.find((p) => p.id === id))
      .filter((p): p is Product => Boolean(p && !inBagIds.has(p.id)))
      .slice(0, 2);
  }, [bag, products]);

  const applySortAndLoyaltyFilter = (list: Product[]) => {
    const filtered = onlyLoyalty ? list.filter((p) => p.hasLoyaltyPoints) : list;
    if (sortBy === 'menor-preco') return [...filtered].sort((a, b) => a.price - b.price);
    if (sortBy === 'maior-preco') return [...filtered].sort((a, b) => b.price - a.price);
    return filtered;
  };

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const searchResults = useMemo(() => {
    if (!normalizedQuery) return [];
    const matched = products.filter(
      (p) =>
        p.name.toLowerCase().includes(normalizedQuery) ||
        p.description.toLowerCase().includes(normalizedQuery) ||
        p.categoryLabel.toLowerCase().includes(normalizedQuery)
    );
    return applySortAndLoyaltyFilter(matched);
  }, [products, normalizedQuery, sortBy, onlyLoyalty]);

  const categoryProducts = useMemo(() => {
    if (activeCategory === 'inicio') return [];
    if (activeCategory === 'favoritos') {
      return applySortAndLoyaltyFilter(products.filter((p) => favorites.includes(p.id)));
    }
    return applySortAndLoyaltyFilter(products.filter((p) => p.categoryId === activeCategory));
  }, [products, activeCategory, favorites, sortBy, onlyLoyalty]);

  const homeSections = useMemo(
    () => [
      {
        key: 'mais-pedidos' as const,
        title: 'Mais pedidos',
        subtitle: 'Os salgados que mais saem no balcão e no delivery',
        items: applySortAndLoyaltyFilter(
          products.filter((p) => p.homeSections?.includes('mais-pedidos'))
        ),
      },
      {
        key: 'promocoes' as const,
        title: 'Ofertas do dia',
        subtitle: 'Salgados selecionados com preço especial',
        items: applySortAndLoyaltyFilter(
          products.filter((p) => p.homeSections?.includes('promocoes'))
        ),
      },
      {
        key: 'experimentar' as const,
        title: 'Clássicos da casa',
        subtitle: 'Pastéis bem recheados, fritos na hora do seu pedido',
        items: applySortAndLoyaltyFilter(
          products.filter((p) => p.homeSections?.includes('experimentar'))
        ),
      },
    ],
    [products, sortBy, onlyLoyalty]
  );

  return (
    <div
      className={`flex min-h-screen flex-col bg-surface-page ${
        totalBagItems > 0 && activeTab === 'cardapio'
          ? 'app-shell-pad-with-bag'
          : 'app-shell-pad'
      }`}
    >
      <SplashScreen />
      <Header
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        activeTab={activeTab}
        onTabChange={selectTab}
        onOpenLoyalty={() => setLoyaltyOpen(true)}
        onOpenMobileBag={() => setMobileBagOpen(true)}
        bagCount={totalBagItems}
        favoritesCount={favorites.length}
        onSelectFavorites={() => {
          setActiveTab('cardapio');
          selectCategory('favoritos');
        }}
        deliveryMode={deliveryMode}
        onDeliveryModeChange={setDeliveryMode}
        customer={customer}
      />

      <main
        ref={mainRef}
        className="mx-auto w-full max-w-container flex-1 px-4 py-5 sm:px-6 lg:px-8 lg:py-6"
      >
        {activeTab === 'cardapio' && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Barra lateral esquerda desktop */}
            <aside className="hidden lg:col-span-2 lg:block" aria-label="Categorias e filtros">
              <div className="sticky-rail no-scrollbar z-sticky space-y-4">
                <div className="rounded-card border border-border-subtle bg-surface-card p-3 shadow-card">
                  <p className="px-2.5 pb-2 text-xs font-semibold text-ink-secondary">
                    Categorias
                  </p>
                  <ul className="space-y-1">
                    {CATEGORIES.map((category) => {
                      const isActive = activeCategory === category.id && !normalizedQuery;
                      const count =
                        category.id === 'inicio'
                          ? products.length
                          : categoryCounts.get(category.id) ?? 0;
                      return (
                        <li key={category.id}>
                          <button
                            type="button"
                            onClick={() => selectCategory(category.id)}
                            className={`flex min-h-10 w-full items-center justify-between rounded-control px-3 py-2 text-sm font-medium transition-colors duration-150 ${
                              isActive
                                ? 'bg-brand text-ink-inverse'
                                : 'text-ink-primary hover:bg-surface-subtle hover:text-brand'
                            }`}
                          >
                            <span className="truncate">{category.label}</span>
                            <span
                              className={`price-num text-xs ${
                                isActive ? 'text-brand-on-dark' : 'text-ink-muted'
                              }`}
                            >
                              {count}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                    <li>
                      <button
                        type="button"
                        onClick={() => selectCategory('favoritos')}
                        className={`flex min-h-10 w-full items-center justify-between rounded-control px-3 py-2 text-sm font-medium transition-colors duration-150 ${
                          activeCategory === 'favoritos' && !normalizedQuery
                            ? 'bg-brand text-ink-inverse'
                            : 'text-ink-primary hover:bg-surface-subtle hover:text-brand'
                        }`}
                      >
                        <span className="inline-flex items-center gap-1.5">
                          <Heart className="h-3.5 w-3.5" />
                          Favoritos
                        </span>
                        <span
                          className={`price-num text-xs ${
                            activeCategory === 'favoritos' && !normalizedQuery
                              ? 'text-brand-on-dark'
                              : 'text-ink-muted'
                          }`}
                        >
                          {favorites.length}
                        </span>
                      </button>
                    </li>
                  </ul>
                </div>

                <div className="rounded-card border border-border-subtle bg-surface-card p-3.5 shadow-card">
                  <p className="text-xs font-semibold text-ink-secondary">Fidelidade</p>
                  <button
                    type="button"
                    onClick={() => setOnlyLoyalty((v) => !v)}
                    className={`mt-2 flex min-h-10 w-full items-center justify-between rounded-control border px-3 py-2 text-xs font-semibold transition-colors duration-150 ${
                      onlyLoyalty
                        ? 'border-loyalty-border bg-loyalty-soft text-loyalty-ink'
                        : 'border-border-strong bg-surface-page text-ink-primary hover:border-loyalty-gold'
                    }`}
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <Award className="h-3.5 w-3.5 text-loyalty-gold" />
                      Só itens com pontos
                    </span>
                    <span>{onlyLoyalty ? 'Ativo' : 'Filtrar'}</span>
                  </button>
                </div>
              </div>
            </aside>

            {/* Coluna central */}
            <div className="min-w-0 space-y-5 lg:col-span-7">
              {/* Chips horizontais mobile/tablet — sempre no topo para acesso imediato com o polegar */}
              {!normalizedQuery && (
                <div
                  className="no-scrollbar -mx-4 flex items-center gap-2 overflow-x-auto px-4 pb-1 sm:-mx-6 sm:px-6 lg:hidden"
                  role="tablist"
                  aria-label="Categorias do cardápio"
                >
                  {CATEGORIES.map((category) => {
                    const isActive = activeCategory === category.id;
                    return (
                      <Chip
                        key={category.id}
                        role="tab"
                        aria-selected={isActive}
                        active={isActive}
                        onClick={() => selectCategory(category.id)}
                      >
                        {category.label}
                      </Chip>
                    );
                  })}
                  <Chip
                    role="tab"
                    aria-selected={activeCategory === 'favoritos'}
                    active={activeCategory === 'favoritos'}
                    count={favorites.length}
                    onClick={() => selectCategory('favoritos')}
                  >
                    <Heart className="h-3.5 w-3.5" />
                    Favoritos
                  </Chip>
                </div>
              )}

              {!normalizedQuery && activeCategory === 'inicio' && (
                <div className="space-y-4">
                  <HeroShowcase
                    products={products}
                    onSelectProduct={setSelectedProduct}
                    onExploreSalgados={() => selectCategory('salgados-fritos')}
                    onFilterLoyalty={() => {
                      selectCategory('inicio');
                      setOnlyLoyalty(true);
                    }}
                  />

                  <LoyaltyBanner
                    customer={customer}
                    onOpenDetails={() => setLoyaltyOpen(true)}
                  />
                </div>
              )}

              {/* Barra de ordenação e filtro rápido de pontos */}
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-card border border-border-subtle bg-surface-card px-3.5 py-2 shadow-card">
                <div className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-ink-secondary">
                  <ArrowUpDown className="h-3.5 w-3.5 text-brand" />
                  <span>Ordenar:</span>
                  {(
                    [
                      { id: 'relevancia', label: 'Destaques' },
                      { id: 'menor-preco', label: 'Menor preço' },
                      { id: 'maior-preco', label: 'Maior preço' },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setSortBy(opt.id)}
                      className={`min-h-9 rounded-control px-3 py-1.5 text-xs font-semibold transition-colors duration-150 ${
                        sortBy === opt.id
                          ? 'bg-brand-soft text-brand'
                          : 'text-ink-secondary hover:bg-surface-subtle hover:text-ink-primary'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setOnlyLoyalty((v) => !v)}
                  className={`inline-flex min-h-9 items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold transition-colors duration-150 ${
                    onlyLoyalty
                      ? 'border-loyalty-border bg-loyalty-soft text-loyalty-ink'
                      : 'border-border-strong bg-surface-page text-ink-secondary hover:border-loyalty-gold hover:text-ink-primary lg:hidden'
                  }`}
                >
                  <Award className="h-3.5 w-3.5 text-loyalty-gold" />
                  <span>{onlyLoyalty ? 'Só itens com pontos' : 'Valem pontos'}</span>
                  {onlyLoyalty && <X className="h-3.5 w-3.5" />}
                </button>
              </div>

              {normalizedQuery ? (
                <section className="anchor-section space-y-4">
                  <div className="flex items-center justify-between">
                    <h2 className="font-display text-lg font-bold text-ink-primary">
                      Busca por "{searchQuery}"
                    </h2>
                    <span className="text-xs font-medium text-ink-secondary">
                      {searchResults.length}{' '}
                      {searchResults.length === 1 ? 'item' : 'itens'}
                    </span>
                  </div>

                  {searchResults.length === 0 ? (
                    <EmptyState
                      icon={<Search className="h-7 w-7" />}
                      title="Não encontramos esse item"
                      description="Tente buscar por pastel, coxinha, esfirra, molho ou refrigerante."
                      action={
                        <Button
                          variant="primary"
                          size="sm"
                          onClick={() => {
                            setSearchQuery('');
                            setOnlyLoyalty(false);
                          }}
                        >
                          Limpar busca e filtros
                        </Button>
                      }
                    />
                  ) : (
                    <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 sm:gap-4">
                      {searchResults.map((product) => (
                        <ProductCard
                          key={product.id}
                          product={product}
                          quantityInBag={bagQuantityByProductId.get(product.id) ?? 0}
                          isFavorite={favorites.includes(product.id)}
                          onToggleFavorite={toggleFavorite}
                          onSelect={setSelectedProduct}
                          onQuickAdd={(p) => addToBag(p, 1)}
                          onQuickDecrement={quickDecrementProduct}
                        />
                      ))}
                    </div>
                  )}
                </section>
              ) : activeCategory === 'inicio' ? (
                <div className="space-y-8">
                  {homeSections.map(
                    (section) =>
                      section.items.length > 0 && (
                        <section key={section.key} className="anchor-section space-y-3.5">
                          <div className="flex items-end justify-between gap-2">
                            <div>
                              <h2 className="font-display text-lg font-bold text-ink-primary sm:text-xl">
                                {section.title}
                              </h2>
                              <p className="text-xs text-ink-secondary sm:text-sm">
                                {section.subtitle}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => selectCategory('salgados-fritos')}
                              className="min-h-9 shrink-0 rounded-control px-2 text-xs font-semibold text-brand hover:underline"
                            >
                              Ver salgados
                            </button>
                          </div>

                          <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 sm:gap-4">
                            {section.items.map((product) => (
                              <ProductCard
                                key={product.id}
                                product={product}
                                quantityInBag={bagQuantityByProductId.get(product.id) ?? 0}
                                isFavorite={favorites.includes(product.id)}
                                onToggleFavorite={toggleFavorite}
                                onSelect={setSelectedProduct}
                                onQuickAdd={(p) => addToBag(p, 1)}
                                onQuickDecrement={quickDecrementProduct}
                              />
                            ))}
                          </div>
                        </section>
                      )
                  )}
                </div>
              ) : (
                <section className="anchor-section space-y-4">
                  <div className="flex items-center justify-between">
                    <h2 className="font-display text-xl font-bold text-ink-primary">
                      {activeCategory === 'favoritos'
                        ? 'Seus favoritos'
                        : CATEGORIES.find((c) => c.id === activeCategory)?.label}
                    </h2>
                    <span className="text-xs font-medium text-ink-secondary">
                      {categoryProducts.length}{' '}
                      {categoryProducts.length === 1 ? 'item' : 'itens'}
                    </span>
                  </div>

                  {categoryProducts.length === 0 ? (
                    <EmptyState
                      icon={<Heart className="h-7 w-7" />}
                      title={
                        activeCategory === 'favoritos'
                          ? 'Você ainda não salvou favoritos'
                          : 'Nenhum item pontua nesta categoria'
                      }
                      description={
                        activeCategory === 'favoritos'
                          ? 'Toque no coração de qualquer salgado ou bebida para achar rápido na próxima vez.'
                          : 'Bebidas, doces e molhos não acumulam pontos. Desative o filtro para ver todos os itens.'
                      }
                      action={
                        onlyLoyalty && activeCategory !== 'favoritos' ? (
                          <Button
                            variant="secondary"
                            size="sm"
                            onClick={() => setOnlyLoyalty(false)}
                          >
                            Mostrar toda a categoria
                          </Button>
                        ) : undefined
                      }
                    />
                  ) : (
                    <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 sm:gap-4">
                      {categoryProducts.map((product) => (
                        <ProductCard
                          key={product.id}
                          product={product}
                          quantityInBag={bagQuantityByProductId.get(product.id) ?? 0}
                          isFavorite={favorites.includes(product.id)}
                          onToggleFavorite={toggleFavorite}
                          onSelect={setSelectedProduct}
                          onQuickAdd={(p) => addToBag(p, 1)}
                          onQuickDecrement={quickDecrementProduct}
                        />
                      ))}
                    </div>
                  )}
                </section>
              )}
            </div>

            {/* Coluna direita: Sacola fixa desktop */}
            <aside className="hidden lg:col-span-3 lg:block">
              <div className="sticky-rail no-scrollbar z-sticky">
                <BagPanel
                  items={bag}
                  suggestions={bagSuggestions}
                  onQuickAddSuggestion={(p) => addToBag(p, 1)}
                  onIncrement={incrementBagItem}
                  onDecrement={decrementBagItem}
                  onClear={() => setBag([])}
                  onCheckout={() => setCheckoutOpen(true)}
                />
              </div>
            </aside>
          </div>
        )}

        {activeTab === 'pedidos' && (
          <OrdersView
            customer={customer}
            orders={orders}
            onAuthenticate={handleAuthenticate}
            onGoToMenu={() => setActiveTab('cardapio')}
            onRepeatOrder={handleRepeatOrder}
          />
        )}

        {activeTab === 'conta' && (
          <AccountView
            customer={customer}
            onAuthenticate={handleAuthenticate}
            onLogout={handleLogout}
            onOpenLoyalty={() => setLoyaltyOpen(true)}
          />
        )}
      </main>

      <footer className="mt-10 border-t border-border-subtle bg-surface-card py-6 text-center text-xs text-ink-secondary">
        <div className="mx-auto max-w-container px-4 sm:px-6 lg:px-8">
          <p className="font-display font-bold text-ink-primary">{BRAND_ASSETS.storeName}</p>
          <p className="mt-1">{BRAND_ASSETS.tagline}</p>
        </div>
      </footer>

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className={`animate-sheet-in fixed right-4 z-toast flex items-center gap-2 rounded-control bg-ink-primary px-4 py-2.5 text-xs font-semibold text-ink-inverse shadow-overlay lg:right-6 ${
            totalBagItems > 0 && activeTab === 'cardapio'
              ? 'toast-offset-with-bag'
              : 'toast-offset'
          }`}
        >
          <CheckCircle2 className="h-4 w-4 text-brand-on-dark" />
          <span>{toastMessage}</span>
        </div>
      )}

      {totalBagItems > 0 && activeTab === 'cardapio' && !mobileBagOpen && (
        <div className="mobile-bagbar fixed left-0 right-0 z-floating px-4 lg:hidden">
          <button
            type="button"
            onClick={() => setMobileBagOpen(true)}
            className="flex min-h-12 w-full items-center justify-between rounded-control bg-brand px-4 py-3 text-sm font-semibold text-ink-inverse shadow-overlay transition-colors duration-150 hover:bg-brand-hover"
          >
            <span className="flex items-center gap-2">
              <ShoppingBag className="h-4 w-4" />
              <span>Ver sacola ({totalBagItems})</span>
            </span>
            <span className="price-num text-base font-bold">{formatBRL(totalBagPrice)}</span>
          </button>
        </div>
      )}

      <nav
        aria-label="Navegação inferior"
        className="mobile-tabbar fixed bottom-0 left-0 right-0 z-floating grid grid-cols-4 border-t border-border-subtle bg-surface-card lg:hidden"
      >
        <button
          type="button"
          onClick={() => selectTab('cardapio')}
          className={`flex min-h-14 flex-col items-center justify-center gap-1 py-2 text-xs font-semibold transition-colors duration-150 ${
            activeTab === 'cardapio' ? 'text-brand' : 'text-ink-muted'
          }`}
        >
          <Home className="h-5 w-5" />
          <span>Cardápio</span>
        </button>
        <button
          type="button"
          onClick={() => selectTab('pedidos')}
          className={`flex min-h-14 flex-col items-center justify-center gap-1 py-2 text-xs font-semibold transition-colors duration-150 ${
            activeTab === 'pedidos' ? 'text-brand' : 'text-ink-muted'
          }`}
        >
          <ClipboardList className="h-5 w-5" />
          <span>Pedidos</span>
        </button>
        <button
          type="button"
          onClick={() => selectTab('conta')}
          className={`flex min-h-14 flex-col items-center justify-center gap-1 py-2 text-xs font-semibold transition-colors duration-150 ${
            activeTab === 'conta' ? 'text-brand' : 'text-ink-muted'
          }`}
        >
          <User className="h-5 w-5" />
          <span>{customer ? 'Conta' : 'Entrar'}</span>
        </button>
        <button
          type="button"
          onClick={() => setMobileBagOpen(true)}
          className="relative flex min-h-14 flex-col items-center justify-center gap-1 py-2 text-xs font-semibold text-ink-muted transition-colors duration-150 hover:text-brand"
        >
          <div className="relative">
            <ShoppingBag className="h-5 w-5" />
            {totalBagItems > 0 && (
              <span className="price-num absolute -right-2.5 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-brand px-1 text-xs font-bold text-ink-inverse">
                {totalBagItems}
              </span>
            )}
          </div>
          <span>Sacola</span>
        </button>
      </nav>

      <ModalSheet
        isOpen={mobileBagOpen}
        onClose={() => setMobileBagOpen(false)}
        variant="drawer"
        ariaLabel="Sacola de pedidos"
      >
        <div className="flex h-full flex-col p-4">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs font-semibold text-ink-secondary">Resumo do pedido</span>
            <button
              type="button"
              onClick={() => setMobileBagOpen(false)}
              aria-label="Fechar sacola"
              className="flex h-11 w-11 items-center justify-center rounded-control bg-surface-card text-ink-primary border border-border-subtle"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="flex-1 overflow-hidden">
            <BagPanel
              items={bag}
              suggestions={bagSuggestions}
              onQuickAddSuggestion={(p) => addToBag(p, 1)}
              onIncrement={incrementBagItem}
              onDecrement={decrementBagItem}
              onClear={() => setBag([])}
              onCheckout={() => {
                setMobileBagOpen(false);
                setCheckoutOpen(true);
              }}
            />
          </div>
        </div>
      </ModalSheet>

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToBag={(product, quantity, notes) => addToBag(product, quantity, notes)}
      />

      <LoyaltyModal
        isOpen={loyaltyOpen}
        customer={customer}
        onClose={() => setLoyaltyOpen(false)}
      />

      <CheckoutModal
        isOpen={checkoutOpen}
        items={bag}
        customer={customer}
        initialDeliveryType={deliveryMode}
        onClose={() => setCheckoutOpen(false)}
        onSubmitOrder={handleCreateOrder}
      />
    </div>
  );
}

export default App;

import {
  ArrowUpDown,
  Award,
  CheckCircle2,
  ClipboardList,
  Heart,
  Home,
  ShoppingBag,
  User,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { BagPanel } from './components/BagPanel';
import { CheckoutModal } from './components/CheckoutModal';
import { ActiveTab, Header } from './components/Header';
import { HeroShowcase } from './components/HeroShowcase';
import { LoyaltyBanner } from './components/LoyaltyBanner';
import { LoyaltyModal } from './components/LoyaltyModal';
import { AccountView, OrdersView } from './components/OrdersAndAccountView';
import { ProductCard } from './components/ProductCard';
import { ProductModal } from './components/ProductModal';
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
      showToast(exists ? 'Removido dos favoritos' : 'Salvo nos favoritos');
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
    showToast(`${product.name} adicionado à sacola`);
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
    showToast(`Itens do pedido #${order.id} carregados na sacola`);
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
        subtitle: 'Os favoritos dos clientes Lileamar',
        items: applySortAndLoyaltyFilter(
          products.filter((p) => p.homeSections?.includes('mais-pedidos'))
        ),
      },
      {
        key: 'promocoes' as const,
        title: 'Promoções',
        subtitle: 'Seleção especial com preço promocional',
        items: applySortAndLoyaltyFilter(
          products.filter((p) => p.homeSections?.includes('promocoes'))
        ),
      },
      {
        key: 'experimentar' as const,
        title: 'Você precisa experimentar',
        subtitle: 'Sugestões da casa preparadas na hora',
        items: applySortAndLoyaltyFilter(
          products.filter((p) => p.homeSections?.includes('experimentar'))
        ),
      },
    ],
    [products, sortBy, onlyLoyalty]
  );

  return (
    <div
      className={`min-h-screen flex flex-col bg-[#F8F7F4] lg:pb-0 ${
        totalBagItems > 0 ? 'pb-36' : 'pb-20'
      }`}
    >
      <Header
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        onOpenLoyalty={() => setLoyaltyOpen(true)}
        onOpenMobileBag={() => setMobileBagOpen(true)}
        bagCount={totalBagItems}
        favoritesCount={favorites.length}
        onSelectFavorites={() => {
          setActiveTab('cardapio');
          setSearchQuery('');
          setActiveCategory('favoritos');
        }}
        deliveryMode={deliveryMode}
        onDeliveryModeChange={setDeliveryMode}
        customer={customer}
      />

      <main className="mx-auto w-full max-w-[1600px] flex-1 px-4 py-6 sm:px-6 lg:px-8">
        {activeTab === 'cardapio' && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-[210px_1fr_330px]">
            {/* Barra lateral esquerda exclusiva para desktop */}
            <aside className="hidden lg:block" aria-label="Categorias e filtros">
              <div className="sticky top-[140px] max-h-[calc(100vh-160px)] space-y-4 overflow-y-auto no-scrollbar">
                <div className="rounded-2xl border border-[#E5E7E2] bg-white p-3 shadow-2xs">
                  <p className="px-2.5 pb-2 text-[11px] font-bold uppercase tracking-wider text-[#6B776D]">
                    Cardápio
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
                            onClick={() => {
                              setSearchQuery('');
                              setActiveCategory(category.id);
                            }}
                            className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-sm font-medium transition ${
                              isActive
                                ? 'bg-[#0F3D1E] text-white'
                                : 'text-[#3F4A41] hover:bg-[#F1F3EF] hover:text-[#0F3D1E]'
                            }`}
                          >
                            <span>{category.label}</span>
                            <span
                              className={`text-xs ${
                                isActive ? 'text-[#B7D4C0]' : 'text-[#7A867C]'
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
                        onClick={() => {
                          setSearchQuery('');
                          setActiveCategory('favoritos');
                        }}
                        className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-sm font-medium transition ${
                          activeCategory === 'favoritos' && !normalizedQuery
                            ? 'bg-[#0F3D1E] text-white'
                            : 'text-[#3F4A41] hover:bg-[#F1F3EF] hover:text-[#0F3D1E]'
                        }`}
                      >
                        <span className="inline-flex items-center gap-1.5">
                          <Heart className="h-3.5 w-3.5" />
                          Favoritos
                        </span>
                        <span
                          className={`text-xs ${
                            activeCategory === 'favoritos' && !normalizedQuery
                              ? 'text-[#B7D4C0]'
                              : 'text-[#7A867C]'
                          }`}
                        >
                          {favorites.length}
                        </span>
                      </button>
                    </li>
                  </ul>
                </div>

                <div className="rounded-2xl border border-[#E5E7E2] bg-white p-4 shadow-2xs">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#6B776D]">
                    Filtros rápidos
                  </p>
                  <button
                    type="button"
                    onClick={() => setOnlyLoyalty((v) => !v)}
                    className={`mt-2.5 flex w-full items-center justify-between rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                      onlyLoyalty
                        ? 'border-[#F59E0B] bg-[#FEF7E0] text-[#92400E]'
                        : 'border-[#DCE0DA] bg-[#F8F7F4] text-[#3F4A41] hover:border-[#0F3D1E]/40'
                    }`}
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <Award className="h-3.5 w-3.5" />
                      Acumula pontos
                    </span>
                    <span>{onlyLoyalty ? 'Ativo' : 'Todos'}</span>
                  </button>
                </div>
              </div>
            </aside>

            {/* Coluna central */}
            <div className="min-w-0 space-y-6">
              {!normalizedQuery && (
                <div className="space-y-4">
                  <HeroShowcase
                    products={products}
                    onSelectProduct={setSelectedProduct}
                    onExploreSalgados={() => setActiveCategory('salgados-fritos')}
                    onFilterLoyalty={() => {
                      setActiveCategory('inicio');
                      setOnlyLoyalty(true);
                    }}
                  />

                  <LoyaltyBanner
                    customer={customer}
                    onOpenDetails={() => setLoyaltyOpen(true)}
                  />
                </div>
              )}

              {/* Pills horizontais apenas no mobile/tablet */}
              {!normalizedQuery && (
                <div className="relative lg:hidden">
                  <div
                    className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1 pr-6"
                    role="tablist"
                    aria-label="Categorias do cardápio"
                  >
                    {CATEGORIES.map((category) => {
                      const isActive = activeCategory === category.id;
                      return (
                        <button
                          key={category.id}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          onClick={() => setActiveCategory(category.id)}
                          className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition ${
                            isActive
                              ? 'bg-[#0F3D1E] text-white shadow-xs'
                              : 'border border-[#DCE0DA] bg-white text-[#3F4A41] hover:border-[#0F3D1E]/40 hover:text-[#0F3D1E]'
                          }`}
                        >
                          {category.label}
                        </button>
                      );
                    })}
                    <button
                      type="button"
                      role="tab"
                      aria-selected={activeCategory === 'favoritos'}
                      onClick={() => setActiveCategory('favoritos')}
                      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold transition ${
                        activeCategory === 'favoritos'
                          ? 'bg-[#0F3D1E] text-white shadow-xs'
                          : 'border border-[#DCE0DA] bg-white text-[#3F4A41]'
                      }`}
                    >
                      <Heart className="h-3.5 w-3.5" />
                      Favoritos
                    </button>
                  </div>
                  <div className="pointer-events-none absolute right-0 top-0 h-full w-8 bg-gradient-to-l from-[#F8F7F4] to-transparent" />
                </div>
              )}

              {/* Barra de ordenação */}
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#E5E7E2] bg-white px-4 py-2.5">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#525E54]">
                  <ArrowUpDown className="h-3.5 w-3.5 text-[#0F3D1E]" />
                  <span>Ordenar:</span>
                  <div className="flex flex-wrap gap-1">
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
                        className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                          sortBy === opt.id
                            ? 'bg-[#E8F1EB] text-[#0F3D1E]'
                            : 'text-[#525E54] hover:bg-[#F8F7F4]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                {onlyLoyalty && (
                  <button
                    type="button"
                    onClick={() => setOnlyLoyalty(false)}
                    className="inline-flex items-center gap-1 rounded-full bg-[#FEF7E0] px-2.5 py-1 text-[11px] font-semibold text-[#92400E]"
                  >
                    Somente com pontos
                    <X className="h-3 w-3" />
                  </button>
                )}
              </div>

              {normalizedQuery ? (
                <section className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h2 className="font-display text-lg font-bold text-[#141A15]">
                      Resultados para "{searchQuery}"
                    </h2>
                    <span className="text-xs font-medium text-[#525E54]">
                      {searchResults.length}{' '}
                      {searchResults.length === 1 ? 'item encontrado' : 'itens encontrados'}
                    </span>
                  </div>

                  {searchResults.length === 0 ? (
                    <div className="rounded-2xl border border-[#E5E7E2] bg-white p-10 text-center">
                      <p className="font-display text-base font-bold text-[#141A15]">
                        Nenhum produto encontrado
                      </p>
                      <p className="mt-1 text-sm text-[#525E54]">
                        Tente buscar por coxinha, pastel, refrigerante ou doce.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setSearchQuery('');
                          setOnlyLoyalty(false);
                        }}
                        className="mt-4 rounded-xl bg-[#0F3D1E] px-4 py-2 text-xs font-semibold text-white"
                      >
                        Limpar filtros
                      </button>
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 sm:gap-4 xl:grid-cols-4">
                      {searchResults.map((product, idx) => (
                        <ProductCard
                          key={product.id}
                          product={product}
                          index={idx}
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
                        <section key={section.key} className="space-y-3.5">
                          <div className="flex items-end justify-between gap-2">
                            <div>
                              <h2 className="font-display text-lg font-bold text-[#141A15] sm:text-xl">
                                {section.title}
                              </h2>
                              <p className="text-xs text-[#525E54] sm:text-sm">
                                {section.subtitle}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => setActiveCategory('salgados-fritos')}
                              className="text-xs font-semibold text-[#0F3D1E] hover:underline"
                            >
                              Ver todos
                            </button>
                          </div>

                          <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 sm:gap-4 xl:grid-cols-4">
                            {section.items.map((product, idx) => (
                              <ProductCard
                                key={product.id}
                                product={product}
                                index={idx}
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
                <section className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h2 className="font-display text-xl font-bold text-[#141A15]">
                      {activeCategory === 'favoritos'
                        ? 'Meus Favoritos'
                        : CATEGORIES.find((c) => c.id === activeCategory)?.label}
                    </h2>
                    <span className="text-xs font-medium text-[#525E54]">
                      {categoryProducts.length}{' '}
                      {categoryProducts.length === 1 ? 'item' : 'itens'}
                    </span>
                  </div>

                  {categoryProducts.length === 0 ? (
                    <div className="rounded-2xl border border-[#E5E7E2] bg-white p-10 text-center">
                      <Heart className="mx-auto h-8 w-8 text-[#8C988E]" />
                      <p className="font-display mt-3 text-base font-bold text-[#141A15]">
                        {activeCategory === 'favoritos'
                          ? 'Nenhum favorito salvo ainda'
                          : 'Nenhum item encontrado com este filtro'}
                      </p>
                      <p className="mt-1 text-sm text-[#525E54]">
                        {activeCategory === 'favoritos'
                          ? 'Toque no coração dos produtos para salvá-los aqui.'
                          : 'Desative o filtro de pontos para ver toda a categoria.'}
                      </p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 sm:gap-4 xl:grid-cols-4">
                      {categoryProducts.map((product, idx) => (
                        <ProductCard
                          key={product.id}
                          product={product}
                          index={idx}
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
            <aside className="hidden lg:block">
              <div className="sticky top-[140px] max-h-[calc(100vh-160px)] overflow-y-auto no-scrollbar">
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

      <footer className="mt-10 border-t border-[#E5E7E2] bg-white py-6 text-center text-xs text-[#525E54]">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8">
          <p className="font-display font-semibold text-[#141A15]">{BRAND_ASSETS.storeName}</p>
          <p className="mt-1">{BRAND_ASSETS.tagline}</p>
        </div>
      </footer>

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="animate-pop-in fixed bottom-24 right-4 z-40 flex items-center gap-2 rounded-xl bg-[#0F3D1E] px-4 py-2.5 text-xs font-semibold text-white shadow-lg lg:bottom-6 lg:right-6"
        >
          <CheckCircle2 className="h-4 w-4 text-[#FDE68A]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {totalBagItems > 0 && activeTab === 'cardapio' && !mobileBagOpen && (
        <div className="fixed bottom-16 left-0 right-0 z-30 px-4 pb-2 lg:hidden">
          <button
            type="button"
            onClick={() => setMobileBagOpen(true)}
            className="flex w-full items-center justify-between rounded-2xl bg-[#0F3D1E] px-4 py-3 text-sm font-semibold text-white shadow-lg"
          >
            <span className="flex items-center gap-2">
              <ShoppingBag className="h-4 w-4 text-[#FDE68A]" />
              Ver sacola ({totalBagItems})
            </span>
            <span>{formatBRL(totalBagPrice)}</span>
          </button>
        </div>
      )}

      <nav
        aria-label="Navegação inferior"
        className="fixed bottom-0 left-0 right-0 z-30 grid grid-cols-4 border-t border-[#E5E7E2] bg-white/95 backdrop-blur-sm lg:hidden"
      >
        <button
          type="button"
          onClick={() => setActiveTab('cardapio')}
          className={`flex flex-col items-center gap-1 py-2.5 text-[11px] font-semibold ${
            activeTab === 'cardapio' ? 'text-[#0F3D1E]' : 'text-[#6B776D]'
          }`}
        >
          <Home className="h-5 w-5" />
          Cardápio
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('pedidos')}
          className={`flex flex-col items-center gap-1 py-2.5 text-[11px] font-semibold ${
            activeTab === 'pedidos' ? 'text-[#0F3D1E]' : 'text-[#6B776D]'
          }`}
        >
          <ClipboardList className="h-5 w-5" />
          Pedidos
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('conta')}
          className={`flex flex-col items-center gap-1 py-2.5 text-[11px] font-semibold ${
            activeTab === 'conta' ? 'text-[#0F3D1E]' : 'text-[#6B776D]'
          }`}
        >
          <User className="h-5 w-5" />
          {customer ? 'Conta' : 'Entrar'}
        </button>
        <button
          type="button"
          onClick={() => setMobileBagOpen(true)}
          className="relative flex flex-col items-center gap-1 py-2.5 text-[11px] font-semibold text-[#6B776D]"
        >
          <div className="relative">
            <ShoppingBag className="h-5 w-5" />
            {totalBagItems > 0 && (
              <span className="absolute -right-2 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#0F3D1E] px-1 text-[10px] font-bold text-white">
                {totalBagItems}
              </span>
            )}
          </div>
          Sacola
        </button>
      </nav>

      {mobileBagOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Sacola de pedidos"
          className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-[2px] lg:hidden"
          onClick={() => setMobileBagOpen(false)}
        >
          <div
            className="animate-slide-in-right flex h-full w-full max-w-md flex-col bg-[#F8F7F4] p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex justify-end">
              <button
                type="button"
                onClick={() => setMobileBagOpen(false)}
                aria-label="Fechar sacola"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#141A15] shadow-xs"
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
        </div>
      )}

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

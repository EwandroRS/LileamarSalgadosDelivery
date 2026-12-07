import { ClipboardList, Home, ShoppingBag, User, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { BagPanel } from './components/BagPanel';
import { CheckoutModal } from './components/CheckoutModal';
import { ActiveTab, Header } from './components/Header';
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
const SESSION_CPF_KEY = 'lileamar_session_cpf_v1';

export function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [activeTab, setActiveTab] = useState<ActiveTab>('cardapio');
  const [activeCategory, setActiveCategory] = useState<CategoryId>('inicio');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [loyaltyOpen, setLoyaltyOpen] = useState(false);
  const [mobileBagOpen, setMobileBagOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  const [bag, setBag] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(BAG_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as CartItem[]) : [];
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

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const searchResults = useMemo(() => {
    if (!normalizedQuery) return [];
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(normalizedQuery) ||
        p.description.toLowerCase().includes(normalizedQuery) ||
        p.categoryLabel.toLowerCase().includes(normalizedQuery)
    );
  }, [products, normalizedQuery]);

  const categoryProducts = useMemo(() => {
    if (activeCategory === 'inicio') return [];
    return products.filter((p) => p.categoryId === activeCategory);
  }, [products, activeCategory]);

  const homeSections = useMemo(
    () => [
      {
        key: 'mais-pedidos' as const,
        title: 'Mais pedidos',
        subtitle: 'Os favoritos dos clientes Lileamar',
        items: products.filter((p) => p.homeSections?.includes('mais-pedidos')),
      },
      {
        key: 'promocoes' as const,
        title: 'Promoções',
        subtitle: 'Seleção especial com preço promocional',
        items: products.filter((p) => p.homeSections?.includes('promocoes')),
      },
      {
        key: 'experimentar' as const,
        title: 'Você precisa experimentar',
        subtitle: 'Sugestões da casa preparadas na hora',
        items: products.filter((p) => p.homeSections?.includes('experimentar')),
      },
    ],
    [products]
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
        customer={customer}
      />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6">
        {activeTab === 'cardapio' && (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_360px]">
            <div className="min-w-0 space-y-6">
              {!normalizedQuery && (
                <LoyaltyBanner
                  customer={customer}
                  onOpenDetails={() => setLoyaltyOpen(true)}
                />
              )}

              {!normalizedQuery && (
                <div className="relative">
                  <div
                    className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1 pr-6 lg:flex-wrap lg:pr-0"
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
                  </div>
                  <div className="pointer-events-none absolute right-0 top-0 h-full w-8 bg-gradient-to-l from-[#F8F7F4] to-transparent lg:hidden" />
                </div>
              )}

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
                        onClick={() => setSearchQuery('')}
                        className="mt-4 rounded-xl bg-[#0F3D1E] px-4 py-2 text-xs font-semibold text-white"
                      >
                        Limpar busca
                      </button>
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 gap-3.5 sm:gap-4 md:grid-cols-3">
                      {searchResults.map((product) => (
                        <ProductCard
                          key={product.id}
                          product={product}
                          quantityInBag={bagQuantityByProductId.get(product.id) ?? 0}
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
                  {homeSections.map((section) => (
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

                      <div className="grid grid-cols-2 gap-3.5 sm:gap-4 md:grid-cols-3">
                        {section.items.map((product) => (
                          <ProductCard
                            key={product.id}
                            product={product}
                            quantityInBag={bagQuantityByProductId.get(product.id) ?? 0}
                            onSelect={setSelectedProduct}
                            onQuickAdd={(p) => addToBag(p, 1)}
                            onQuickDecrement={quickDecrementProduct}
                          />
                        ))}
                      </div>
                    </section>
                  ))}
                </div>
              ) : (
                <section className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h2 className="font-display text-xl font-bold text-[#141A15]">
                      {CATEGORIES.find((c) => c.id === activeCategory)?.label}
                    </h2>
                    <span className="text-xs font-medium text-[#525E54]">
                      {categoryProducts.length}{' '}
                      {categoryProducts.length === 1 ? 'item' : 'itens'}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3.5 sm:gap-4 md:grid-cols-3">
                    {categoryProducts.map((product) => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        quantityInBag={bagQuantityByProductId.get(product.id) ?? 0}
                        onSelect={setSelectedProduct}
                        onQuickAdd={(p) => addToBag(p, 1)}
                        onQuickDecrement={quickDecrementProduct}
                      />
                    ))}
                  </div>
                </section>
              )}
            </div>

            <aside className="hidden lg:block">
              <div className="sticky top-24">
                <BagPanel
                  items={bag}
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
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <p className="font-display font-semibold text-[#141A15]">{BRAND_ASSETS.storeName}</p>
          <p className="mt-1">{BRAND_ASSETS.tagline}</p>
        </div>
      </footer>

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
            className="flex h-full w-full max-w-md flex-col bg-[#F8F7F4] p-4"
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
        onClose={() => setCheckoutOpen(false)}
        onSubmitOrder={handleCreateOrder}
      />
    </div>
  );
}

export default App;

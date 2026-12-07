export type CategoryId =
  | 'inicio'
  | 'salgados-fritos'
  | 'salgados-assados'
  | 'molhos'
  | 'bebidas'
  | 'doces';

export interface Category {
  id: CategoryId;
  label: string;
  firestoreName: string;
}

export type HomeSectionKey = 'mais-pedidos' | 'promocoes' | 'experimentar';

export interface Product {
  id: string;
  name: string;
  rawName: string;
  categoryId: Exclude<CategoryId, 'inicio'>;
  categoryLabel: string;
  price: number;
  description: string;
  imageUrl: string;
  hasLoyaltyPoints: boolean;
  homeSections?: HomeSectionKey[];
  available: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
  notes?: string;
}

export interface CustomerProfile {
  cpf: string;
  name: string;
  phone?: string;
  loyaltyPoints: number;
  loyaltyBalanceBRL: number;
}

export type OrderStatus = 'recebido' | 'preparando' | 'pronto' | 'entregue';

export interface OrderRecord {
  id: string;
  createdAt: string;
  status: OrderStatus;
  items: CartItem[];
  total: number;
  pointsEarned: number;
  deliveryType: 'retirada' | 'entrega';
  address?: string;
  paymentMethod: 'pix' | 'cartao' | 'dinheiro';
}

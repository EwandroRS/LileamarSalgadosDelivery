import { CustomerProfile, OrderRecord, Product } from '../types/domain';

/**
 * Contratos de integração com o back-end Firebase existente (projeto `salgadinhos-lileamar`).
 *
 * Para conectar ao Firebase real sem alterar os componentes de UI:
 * 1. Instale `firebase` (`npm install firebase`).
 * 2. Configure `VITE_FIREBASE_*` no `.env.local`.
 * 3. Implemente estas interfaces usando `getFirestore` / `collection` / `getDocs` / `addDoc`
 *    e exporte a instância no `src/services/index.ts`.
 */

export interface FirebaseConfigEnv {
  apiKey: string;
  authDomain: string;
  projectId: string;
  storageBucket: string;
  messagingSenderId: string;
  appId: string;
}

export const FIREBASE_PROJECT_REFERENCE = {
  projectId: 'salgadinhos-lileamar',
  storageBucket: 'salgadinhos-lileamar.firebasestorage.app',
  storageFolders: {
    brand: 'marca/',
    promotions: 'promocoes/',
    menu: 'cardapio/',
  },
} as const;

export interface CatalogRepository {
  listProducts(): Promise<Product[]>;
}

export interface CustomerRepository {
  findByCPF(cpf: string): Promise<CustomerProfile | null>;
  upsertByCPF(cpf: string, name: string, phone?: string): Promise<CustomerProfile>;
}

export interface OrderRepository {
  listByCPF(cpf: string): Promise<OrderRecord[]>;
  createOrder(
    cpf: string,
    order: Omit<OrderRecord, 'id' | 'createdAt' | 'status'>
  ): Promise<OrderRecord>;
}

import { CATALOG_PRODUCTS } from '../data/catalogSnapshot';
import { CustomerProfile, OrderRecord, Product } from '../types/domain';
import { pointsToBRL, stripCPF } from '../utils/format';
import { CatalogRepository, CustomerRepository, OrderRepository } from './contracts';

const STORAGE_CUSTOMERS_KEY = 'lileamar_customers_v1';
const STORAGE_ORDERS_KEY = 'lileamar_orders_v1';

function readJSON<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeJSON<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignora falha de quota em modo privado
  }
}

export class SnapshotCatalogRepository implements CatalogRepository {
  async listProducts(): Promise<Product[]> {
    return CATALOG_PRODUCTS;
  }
}

export class LocalCustomerRepository implements CustomerRepository {
  async findByCPF(cpf: string): Promise<CustomerProfile | null> {
    const clean = stripCPF(cpf);
    const map = readJSON<Record<string, CustomerProfile>>(STORAGE_CUSTOMERS_KEY, {});
    return map[clean] ?? null;
  }

  async upsertByCPF(cpf: string, name: string, phone?: string): Promise<CustomerProfile> {
    const clean = stripCPF(cpf);
    const map = readJSON<Record<string, CustomerProfile>>(STORAGE_CUSTOMERS_KEY, {});
    const existing = map[clean];
    const profile: CustomerProfile = existing
      ? {
          ...existing,
          name: name.trim() || existing.name,
          phone: phone?.trim() || existing.phone,
        }
      : {
          cpf: clean,
          name: name.trim() || 'Cliente Lileamar',
          phone: phone?.trim(),
          loyaltyPoints: 0,
          loyaltyBalanceBRL: 0,
        };
    map[clean] = profile;
    writeJSON(STORAGE_CUSTOMERS_KEY, map);
    return profile;
  }

  async addPoints(cpf: string, points: number): Promise<CustomerProfile | null> {
    if (points <= 0) return this.findByCPF(cpf);
    const clean = stripCPF(cpf);
    const map = readJSON<Record<string, CustomerProfile>>(STORAGE_CUSTOMERS_KEY, {});
    const existing = map[clean];
    if (!existing) return null;
    const updatedPoints = existing.loyaltyPoints + points;
    const updated: CustomerProfile = {
      ...existing,
      loyaltyPoints: updatedPoints,
      loyaltyBalanceBRL: pointsToBRL(updatedPoints),
    };
    map[clean] = updated;
    writeJSON(STORAGE_CUSTOMERS_KEY, map);
    return updated;
  }
}

export class LocalOrderRepository implements OrderRepository {
  private customerRepo = new LocalCustomerRepository();

  async listByCPF(cpf: string): Promise<OrderRecord[]> {
    const clean = stripCPF(cpf);
    const map = readJSON<Record<string, OrderRecord[]>>(STORAGE_ORDERS_KEY, {});
    return map[clean] ?? [];
  }

  async createOrder(
    cpf: string,
    order: Omit<OrderRecord, 'id' | 'createdAt' | 'status'>
  ): Promise<OrderRecord> {
    const clean = stripCPF(cpf);
    const map = readJSON<Record<string, OrderRecord[]>>(STORAGE_ORDERS_KEY, {});
    const record: OrderRecord = {
      ...order,
      id: `LIL-${Math.random().toString(36).substring(2, 7).toUpperCase()}`,
      createdAt: new Date().toISOString(),
      status: 'recebido',
    };
    const current = map[clean] ?? [];
    map[clean] = [record, ...current];
    writeJSON(STORAGE_ORDERS_KEY, map);

    if (order.pointsEarned > 0) {
      await this.customerRepo.addPoints(clean, order.pointsEarned);
    }
    return record;
  }
}

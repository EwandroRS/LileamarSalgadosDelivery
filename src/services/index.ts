import { CatalogRepository, CustomerRepository, OrderRepository } from './contracts';
import {
  LocalCustomerRepository,
  LocalOrderRepository,
  SnapshotCatalogRepository,
} from './localClientRepository';

/**
 * Ponto único de injeção de dependências do client-side.
 *
 * Hoje utiliza `SnapshotCatalogRepository` + `LocalCustomerRepository` + `LocalOrderRepository`
 * para rodar 100% client-side com os 83 produtos reais extraídos do cardápio.
 *
 * Para conectar ao Firestore da Lileamar (`salgadinhos-lileamar`):
 * basta substituir as instâncias abaixo pelas implementações do Firebase SDK.
 */
export const catalogService: CatalogRepository = new SnapshotCatalogRepository();
export const customerService: CustomerRepository = new LocalCustomerRepository();
export const orderService: OrderRepository = new LocalOrderRepository();

import {
  AlertCircle,
  Award,
  ClipboardList,
  LogOut,
  MapPin,
  RotateCcw,
  ShieldCheck,
  Store,
} from 'lucide-react';
import { useState } from 'react';
import { BRAND_ASSETS } from '../data/catalogSnapshot';
import { CustomerProfile, OrderRecord } from '../types/domain';
import { formatBRL, formatCPFInput, isValidCPF, stripCPF } from '../utils/format';
import { Badge, BadgeVariant, Button, EmptyState, Input } from './ui';

interface CPFGateCardProps {
  title: string;
  description: string;
  onAuthenticate: (cpf: string, name: string) => Promise<void>;
}

function CPFGateCard({ title, description, onAuthenticate }: CPFGateCardProps) {
  const [cpf, setCpf] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!isValidCPF(cpf)) {
      setError('Digite um CPF válido com 11 números.');
      return;
    }
    setLoading(true);
    try {
      await onAuthenticate(stripCPF(cpf), name.trim() || 'Cliente Lileamar');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-md overflow-hidden rounded-card border border-border-subtle bg-surface-card shadow-card">
      <div className="flex items-center gap-3 border-b border-brand-hover bg-brand px-6 py-4 text-ink-inverse">
        <img
          src={BRAND_ASSETS.logoUrl}
          alt={BRAND_ASSETS.storeName}
          className="h-10 w-auto shrink-0 object-contain"
        />
        <div>
          <h2 className="font-display text-base font-bold">{title}</h2>
          <p className="text-xs text-brand-on-dark">Acesso rápido só com seu CPF</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4 p-6">
        <p className="text-sm leading-relaxed text-ink-secondary">{description}</p>

        <Input
          id="auth-cpf"
          label="Seu CPF"
          type="text"
          inputMode="numeric"
          value={cpf}
          onChange={(e) => setCpf(formatCPFInput(e.target.value))}
          placeholder="000.000.000-00"
        />

        <Input
          id="auth-name"
          label="Seu nome (opcional para consulta)"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Como prefere ser chamado"
          autoComplete="name"
        />

        {error && (
          <div
            role="alert"
            className="flex items-start gap-2 rounded-control border border-danger-border bg-danger-soft px-3.5 py-2.5 text-xs font-medium text-danger"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <Button type="submit" variant="primary" size="lg" fullWidth disabled={loading}>
          {loading ? 'Consultando...' : 'Entrar com CPF'}
        </Button>

        <div className="flex items-center justify-center gap-1.5 text-xs text-ink-muted">
          <ShieldCheck className="h-4 w-4 shrink-0 text-brand" />
          <span>Usado somente para seus pedidos e pontos na Lileamar</span>
        </div>
      </form>
    </div>
  );
}

interface OrdersViewProps {
  customer: CustomerProfile | null;
  orders: OrderRecord[];
  onAuthenticate: (cpf: string, name: string) => Promise<void>;
  onGoToMenu: () => void;
  onRepeatOrder: (order: OrderRecord) => void;
}

const STATUS_CONFIG: Record<
  OrderRecord['status'],
  { label: string; variant: BadgeVariant }
> = {
  recebido: { label: 'Recebido', variant: 'brand' },
  preparando: { label: 'Em preparo', variant: 'brandSolid' },
  pronto: { label: 'Pronto para entrega/retirada', variant: 'brandSolid' },
  entregue: { label: 'Entregue', variant: 'neutral' },
};

const PAYMENT_LABEL: Record<OrderRecord['paymentMethod'], string> = {
  pix: 'Pix',
  cartao: 'Cartão',
  dinheiro: 'Dinheiro',
};

export function OrdersView({
  customer,
  orders,
  onAuthenticate,
  onGoToMenu,
  onRepeatOrder,
}: OrdersViewProps) {
  if (!customer) {
    return (
      <CPFGateCard
        title="Seus pedidos"
        description="Digite seu CPF para acompanhar um pedido feito hoje ou repetir um pedido anterior."
        onAuthenticate={onAuthenticate}
      />
    );
  }

  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="font-display text-xl font-bold text-ink-primary">Seus pedidos</h2>
        <span className="price-num text-xs font-medium text-ink-secondary">
          CPF {formatCPFInput(customer.cpf)}
        </span>
      </div>

      {orders.length === 0 ? (
        <EmptyState
          icon={<ClipboardList className="h-7 w-7" />}
          title="Você ainda não fez pedidos por aqui"
          description="Assim que fechar seu primeiro pedido, o status e o histórico aparecem nesta tela."
          action={
            <Button variant="primary" onClick={onGoToMenu}>
              Ir para o cardápio
            </Button>
          }
        />
      ) : (
        <div className="space-y-3.5">
          {orders.map((order) => {
            const statusInfo = STATUS_CONFIG[order.status];
            return (
              <article
                key={order.id}
                className="rounded-card border border-border-subtle bg-surface-card p-5 shadow-card"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle pb-3">
                  <div>
                    <span className="font-display text-sm font-bold text-ink-primary">
                      Pedido #{order.id}
                    </span>
                    <span className="price-num ml-2 text-xs text-ink-muted">
                      {new Date(order.createdAt).toLocaleString('pt-BR', {
                        dateStyle: 'short',
                        timeStyle: 'short',
                      })}
                    </span>
                  </div>
                  <Badge variant={statusInfo.variant}>{statusInfo.label}</Badge>
                </div>

                {/* Modalidade, endereço e pagamento (dados reais do pedido) */}
                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-ink-secondary">
                  <span className="inline-flex items-center gap-1 font-medium text-ink-primary">
                    {order.deliveryType === 'entrega' ? (
                      <>
                        <MapPin className="h-3.5 w-3.5 text-brand" />
                        Entrega
                      </>
                    ) : (
                      <>
                        <Store className="h-3.5 w-3.5 text-brand" />
                        Retirada no balcão
                      </>
                    )}
                  </span>
                  <span>Pagamento: {PAYMENT_LABEL[order.paymentMethod]}</span>
                  {order.address && <span className="truncate">Endereço: {order.address}</span>}
                </div>

                <ul className="mt-3 space-y-1.5 border-t border-border-subtle pt-3 text-sm text-ink-secondary">
                  {order.items.map((item) => (
                    <li
                      key={`${item.product.id}-${item.notes ?? ''}`}
                      className="flex items-baseline justify-between gap-3"
                    >
                      <span>
                        <strong className="price-num font-semibold text-ink-primary">
                          {item.quantity}x
                        </strong>{' '}
                        {item.product.name}
                        {item.notes ? ` (${item.notes})` : ''}
                      </span>
                      <span className="price-num shrink-0 font-semibold text-ink-primary">
                        {formatBRL(item.product.price * item.quantity)}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle pt-3">
                  <div className="space-y-0.5">
                    <span className="block text-xs text-ink-secondary">Total do pedido</span>
                    <span className="price-num text-lg font-extrabold text-brand">
                      {formatBRL(order.total)}
                    </span>
                    {order.pointsEarned > 0 && (
                      <span className="price-num ml-2.5 inline-flex items-center gap-1 text-xs font-semibold text-loyalty-ink">
                        <Award className="h-3.5 w-3.5 text-loyalty-gold" />
                        +{order.pointsEarned} pts
                      </span>
                    )}
                  </div>

                  <Button variant="subtle" size="sm" onClick={() => onRepeatOrder(order)}>
                    <RotateCcw className="h-3.5 w-3.5" />
                    Pedir novamente
                  </Button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}

interface AccountViewProps {
  customer: CustomerProfile | null;
  onAuthenticate: (cpf: string, name: string) => Promise<void>;
  onLogout: () => void;
  onOpenLoyalty: () => void;
}

export function AccountView({
  customer,
  onAuthenticate,
  onLogout,
  onOpenLoyalty,
}: AccountViewProps) {
  if (!customer) {
    return (
      <CPFGateCard
        title="Sua conta"
        description="Entre com seu CPF para consultar quantos pontos você já acumulou no Programa Fidelidade."
        onAuthenticate={onAuthenticate}
      />
    );
  }

  const progressPct = Math.min(100, Math.round((customer.loyaltyPoints / 100) * 100));

  return (
    <div className="mx-auto max-w-xl space-y-4">
      <div className="rounded-card border border-border-subtle bg-surface-card p-5 shadow-card sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-border-subtle pb-4">
          <div>
            <p className="text-xs font-semibold text-ink-secondary">Cliente identificado</p>
            <h2 className="font-display mt-0.5 text-xl font-bold text-ink-primary">
              {customer.name}
            </h2>
            <p className="price-num mt-0.5 text-xs text-ink-secondary">
              CPF {formatCPFInput(customer.cpf)}
            </p>
          </div>

          <Button variant="secondary" size="sm" onClick={onLogout}>
            <LogOut className="h-3.5 w-3.5" />
            Trocar CPF
          </Button>
        </div>

        <div className="mt-5 rounded-card border border-loyalty-border bg-loyalty-soft p-4 sm:p-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-loyalty-ink">
                <Award className="h-4 w-4 text-loyalty-gold" />
                Programa Fidelidade Lileamar
              </p>
              <p className="price-num mt-1.5 text-2xl font-extrabold text-ink-primary">
                {customer.loyaltyPoints} pontos
              </p>
              <p className="price-num mt-0.5 text-xs font-semibold text-loyalty-ink">
                Crédito acumulado: {formatBRL(customer.loyaltyBalanceBRL)}
              </p>
            </div>

            <Button variant="secondary" size="sm" onClick={onOpenLoyalty}>
              Ver regras e simular
            </Button>
          </div>

          <div className="mt-4">
            <div className="mb-1.5 flex items-center justify-between text-xs text-ink-secondary">
              <span>Meta para liberar resgate (100 pts)</span>
              <span className="price-num font-bold text-loyalty-ink">{progressPct}%</span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-surface-card">
              <div
                className="h-full rounded-full bg-loyalty-gold transition-[width] duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

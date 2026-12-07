import { Award, ClipboardList, LogOut, RotateCcw, ShieldCheck, User } from 'lucide-react';
import { useState } from 'react';
import { BRAND_ASSETS } from '../data/catalogSnapshot';
import { CustomerProfile, OrderRecord } from '../types/domain';
import { formatBRL, formatCPFInput, isValidCPF, stripCPF } from '../utils/format';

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
      setError('Digite um CPF válido com 11 dígitos.');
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
    <div className="mx-auto max-w-md overflow-hidden rounded-2xl border border-[#E5E7E2] bg-white shadow-sm">
      <div className="flex items-center gap-3 bg-[#0F3D1E] px-6 py-4 text-white">
        <div className="h-10 w-10 overflow-hidden rounded-xl border border-white/15 bg-[#0F3D1E] p-0.5">
          <img
            src={BRAND_ASSETS.logoUrl}
            alt={BRAND_ASSETS.storeName}
            className="h-full w-full rounded-lg object-cover"
          />
        </div>
        <div>
          <h2 className="font-display text-base font-bold">{title}</h2>
          <p className="text-xs text-[#B7D4C0]">Identificação rápida pelo CPF</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4 p-6">
        <p className="text-sm leading-relaxed text-[#525E54]">{description}</p>
        <div>
          <label htmlFor="auth-cpf" className="mb-1.5 block text-xs font-semibold text-[#141A15]">
            CPF
          </label>
          <input
            id="auth-cpf"
            type="text"
            inputMode="numeric"
            value={cpf}
            onChange={(e) => setCpf(formatCPFInput(e.target.value))}
            placeholder="000.000.000-00"
            className="w-full rounded-xl border border-[#DCE0DA] bg-[#F8F7F4] px-3.5 py-2.5 text-sm text-[#141A15] focus:border-[#0F3D1E] focus:bg-white focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="auth-name" className="mb-1.5 block text-xs font-semibold text-[#141A15]">
            Nome (opcional para consulta)
          </label>
          <input
            id="auth-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Como deseja ser chamado"
            className="w-full rounded-xl border border-[#DCE0DA] bg-[#F8F7F4] px-3.5 py-2.5 text-sm text-[#141A15] focus:border-[#0F3D1E] focus:bg-white focus:outline-none"
          />
        </div>

        {error && (
          <p className="rounded-xl bg-[#FEF2F2] px-3.5 py-2 text-xs font-medium text-[#B91C1C]">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-xl bg-[#0F3D1E] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#174E2A] disabled:opacity-60"
        >
          {loading ? 'Consultando...' : 'Continuar'}
        </button>

        <div className="flex items-center justify-center gap-1.5 text-xs text-[#6B776D]">
          <ShieldCheck className="h-4 w-4 text-[#0F3D1E]" />
          <span>Usado apenas para vincular pedidos e pontos de fidelidade</span>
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

const STATUS_LABEL: Record<OrderRecord['status'], string> = {
  recebido: 'Recebido',
  preparando: 'Em preparo',
  pronto: 'Pronto',
  entregue: 'Entregue',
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
        title="Meus Pedidos"
        description="Informe seu CPF para consultar seus pedidos recentes e acompanhar o status do preparo."
        onAuthenticate={onAuthenticate}
      />
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-xl font-bold text-[#141A15]">Histórico de Pedidos</h2>
        <span className="text-xs font-medium text-[#525E54]">
          CPF {formatCPFInput(customer.cpf)}
        </span>
      </div>

      {orders.length === 0 ? (
        <div className="rounded-2xl border border-[#E5E7E2] bg-white p-10 text-center">
          <ClipboardList className="mx-auto h-8 w-8 text-[#8C988E]" />
          <p className="font-display mt-3 text-base font-bold text-[#141A15]">
            Nenhum pedido registrado ainda
          </p>
          <p className="mt-1 text-sm text-[#525E54]">
            Faça seu primeiro pedido no cardápio para acompanhar aqui.
          </p>
          <button
            type="button"
            onClick={onGoToMenu}
            className="mt-4 rounded-xl bg-[#0F3D1E] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#174E2A]"
          >
            Ver cardápio
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {orders.map((order) => (
            <article
              key={order.id}
              className="rounded-2xl border border-[#E5E7E2] bg-white p-5 shadow-2xs"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F0F1EC] pb-3">
                <div>
                  <span className="font-display text-sm font-bold text-[#141A15]">
                    Pedido #{order.id}
                  </span>
                  <span className="ml-2 text-xs text-[#6B776D]">
                    {new Date(order.createdAt).toLocaleString('pt-BR', {
                      dateStyle: 'short',
                      timeStyle: 'short',
                    })}
                  </span>
                </div>
                <span className="rounded-full bg-[#E8F1EB] px-3 py-1 text-xs font-semibold text-[#0F3D1E]">
                  {STATUS_LABEL[order.status]}
                </span>
              </div>

              <ul className="mt-3 space-y-1 text-sm text-[#525E54]">
                {order.items.map((item) => (
                  <li key={`${item.product.id}-${item.notes ?? ''}`} className="flex justify-between">
                    <span>
                      {item.quantity}x {item.product.name}
                    </span>
                    <span className="font-medium text-[#141A15]">
                      {formatBRL(item.product.price * item.quantity)}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#F0F1EC] pt-3 text-sm">
                <span className="text-xs font-semibold text-[#92400E]">
                  +{order.pointsEarned} pontos acumulados
                </span>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onRepeatOrder(order)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#0F3D1E]/25 bg-[#E8F1EB] px-3 py-1.5 text-xs font-semibold text-[#0F3D1E] transition hover:bg-[#0F3D1E] hover:text-white"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Pedir novamente
                  </button>
                  <span className="font-display text-base font-bold text-[#0F3D1E]">
                    Total: {formatBRL(order.total)}
                  </span>
                </div>
              </div>
            </article>
          ))}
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
        title="Minha Conta"
        description="Entre com seu CPF para visualizar seu saldo no Programa Fidelidade Lileamar e agilizar seus pedidos."
        onAuthenticate={onAuthenticate}
      />
    );
  }

  return (
    <div className="mx-auto max-w-xl space-y-4">
      <div className="rounded-2xl border border-[#E5E7E2] bg-white p-6 shadow-2xs">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E8F1EB] text-[#0F3D1E]">
              <User className="h-6 w-6" />
            </div>
            <div>
              <h2 className="font-display text-lg font-bold text-[#141A15]">{customer.name}</h2>
              <p className="text-xs text-[#525E54]">CPF: {formatCPFInput(customer.cpf)}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onLogout}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#DCE0DA] px-3 py-2 text-xs font-semibold text-[#525E54] transition hover:bg-[#F8F7F4] hover:text-[#141A15]"
          >
            <LogOut className="h-3.5 w-3.5" />
            Sair
          </button>
        </div>

        <div className="mt-5 rounded-2xl border border-[#FDE68A] bg-[#FEF7E0] p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-[#92400E]">
                Programa Fidelidade
              </p>
              <p className="font-display mt-1 text-2xl font-bold text-[#141A15]">
                {customer.loyaltyPoints} pontos
              </p>
              <p className="text-xs text-[#92400E]">
                Saldo equivalente: {formatBRL(customer.loyaltyBalanceBRL)}
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenLoyalty}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F3D1E] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#174E2A]"
            >
              <Award className="h-4 w-4 text-[#FDE68A]" />
              Regras
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

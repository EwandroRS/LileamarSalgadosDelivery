import { Award, CheckCircle2, CreditCard, MapPin, Store, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { CartItem, CustomerProfile, OrderRecord } from '../types/domain';
import {
  calculateLoyaltyPoints,
  formatBRL,
  formatCPFInput,
  isValidCPF,
  stripCPF,
} from '../utils/format';

interface CheckoutModalProps {
  isOpen: boolean;
  items: CartItem[];
  customer: CustomerProfile | null;
  initialDeliveryType?: 'retirada' | 'entrega';
  onClose: () => void;
  onSubmitOrder: (payload: {
    cpf: string;
    name: string;
    deliveryType: 'retirada' | 'entrega';
    address?: string;
    paymentMethod: 'pix' | 'cartao' | 'dinheiro';
  }) => Promise<OrderRecord>;
}

export function CheckoutModal({
  isOpen,
  items,
  customer,
  initialDeliveryType = 'entrega',
  onClose,
  onSubmitOrder,
}: CheckoutModalProps) {
  const [cpf, setCpf] = useState(customer ? formatCPFInput(customer.cpf) : '');
  const [name, setName] = useState(customer?.name ?? '');
  const [deliveryType, setDeliveryType] = useState<'entrega' | 'retirada'>(initialDeliveryType);
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'pix' | 'cartao' | 'dinheiro'>('pix');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  useEffect(() => {
    if (customer) {
      setCpf(formatCPFInput(customer.cpf));
      setName(customer.name);
    }
  }, [customer]);

  useEffect(() => {
    setDeliveryType(initialDeliveryType);
  }, [initialDeliveryType]);

  useEffect(() => {
    if (!isOpen) {
      setConfirmedOrder(null);
      setError(null);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const total = items.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const eligibleSubtotal = items.reduce(
    (acc, item) =>
      item.product.hasLoyaltyPoints ? acc + item.product.price * item.quantity : acc,
    0
  );
  const pointsEarned = calculateLoyaltyPoints(eligibleSubtotal);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!isValidCPF(cpf)) {
      setError('Informe um CPF válido para registrar o pedido e acumular seus pontos.');
      return;
    }
    if (!name.trim()) {
      setError('Informe seu nome para identificação do pedido.');
      return;
    }
    if (deliveryType === 'entrega' && !address.trim()) {
      setError('Informe o endereço completo para entrega.');
      return;
    }

    setSubmitting(true);
    try {
      const order = await onSubmitOrder({
        cpf: stripCPF(cpf),
        name: name.trim(),
        deliveryType,
        address: deliveryType === 'entrega' ? address.trim() : undefined,
        paymentMethod,
      });
      setConfirmedOrder(order);
    } catch {
      setError('Não foi possível registrar o pedido. Tente novamente.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="checkout-modal-title"
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/55 p-0 backdrop-blur-[2px] sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        className="animate-modal-in flex max-h-[92vh] w-full max-w-lg flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#E5E7E2] px-6 py-4">
          <h2 id="checkout-modal-title" className="font-display text-lg font-bold text-[#141A15]">
            {confirmedOrder ? 'Pedido registrado' : 'Finalizar pedido'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar checkout"
            className="flex h-8 w-8 items-center justify-center rounded-full text-[#525E54] hover:bg-[#F1F3EF]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {confirmedOrder ? (
          <div className="space-y-5 p-6 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#E8F1EB] text-[#0F3D1E]">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#525E54]">
                Código do pedido #{confirmedOrder.id}
              </p>
              <h3 className="font-display mt-1 text-xl font-bold text-[#141A15]">
                Recebemos seu pedido
              </h3>
              <p className="mt-1.5 text-sm text-[#525E54]">
                Acompanhe o preparo na aba Pedidos. Total de {formatBRL(confirmedOrder.total)}.
              </p>
            </div>
            {confirmedOrder.pointsEarned > 0 && (
              <div className="inline-flex items-center gap-2 rounded-xl border border-[#FDE68A] bg-[#FEF7E0] px-4 py-2.5 text-sm font-semibold text-[#92400E]">
                <Award className="h-4 w-4" />
                +{confirmedOrder.pointsEarned} pontos adicionados ao seu CPF
              </div>
            )}
            <button
              type="button"
              onClick={onClose}
              className="w-full rounded-xl bg-[#0F3D1E] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#174E2A]"
            >
              Voltar ao cardápio
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex-1 space-y-5 overflow-y-auto p-6">
            <div>
              <span className="mb-2 block text-xs font-semibold uppercase tracking-wide text-[#525E54]">
                Recebimento
              </span>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setDeliveryType('entrega')}
                  className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-sm font-semibold transition ${
                    deliveryType === 'entrega'
                      ? 'border-[#0F3D1E] bg-[#E8F1EB] text-[#0F3D1E]'
                      : 'border-[#DCE0DA] bg-white text-[#525E54] hover:bg-[#F8F7F4]'
                  }`}
                >
                  <MapPin className="h-4 w-4" />
                  Entrega
                </button>
                <button
                  type="button"
                  onClick={() => setDeliveryType('retirada')}
                  className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-sm font-semibold transition ${
                    deliveryType === 'retirada'
                      ? 'border-[#0F3D1E] bg-[#E8F1EB] text-[#0F3D1E]'
                      : 'border-[#DCE0DA] bg-white text-[#525E54] hover:bg-[#F8F7F4]'
                  }`}
                >
                  <Store className="h-4 w-4" />
                  Retirada
                </button>
              </div>
            </div>

            {deliveryType === 'entrega' && (
              <div>
                <label
                  htmlFor="checkout-address"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#525E54]"
                >
                  Endereço de entrega
                </label>
                <input
                  id="checkout-address"
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Rua, número, bairro e complemento"
                  className="w-full rounded-xl border border-[#DCE0DA] bg-[#F8F7F4] px-3.5 py-2.5 text-sm text-[#141A15] focus:border-[#0F3D1E] focus:bg-white focus:outline-none"
                />
              </div>
            )}

            <div>
              <span className="mb-2 block text-xs font-semibold uppercase tracking-wide text-[#525E54]">
                Forma de pagamento
              </span>
              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    { id: 'pix', label: 'Pix' },
                    { id: 'cartao', label: 'Cartão' },
                    { id: 'dinheiro', label: 'Dinheiro' },
                  ] as const
                ).map((method) => (
                  <button
                    key={method.id}
                    type="button"
                    onClick={() => setPaymentMethod(method.id)}
                    className={`flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2.5 text-xs font-semibold transition ${
                      paymentMethod === method.id
                        ? 'border-[#0F3D1E] bg-[#E8F1EB] text-[#0F3D1E]'
                        : 'border-[#DCE0DA] bg-white text-[#525E54] hover:bg-[#F8F7F4]'
                    }`}
                  >
                    <CreditCard className="h-3.5 w-3.5" />
                    {method.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3 rounded-2xl border border-[#E5E7E2] bg-[#FAF9F6] p-4">
              <p className="text-xs leading-relaxed text-[#525E54]">
                Informe seu CPF para vincular o pedido à sua conta e acumular{' '}
                <strong className="text-[#0F3D1E]">+{pointsEarned} pontos</strong> no Programa
                Fidelidade.
              </p>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="checkout-cpf"
                    className="mb-1 block text-xs font-semibold text-[#141A15]"
                  >
                    CPF
                  </label>
                  <input
                    id="checkout-cpf"
                    type="text"
                    inputMode="numeric"
                    value={cpf}
                    onChange={(e) => setCpf(formatCPFInput(e.target.value))}
                    placeholder="000.000.000-00"
                    className="w-full rounded-xl border border-[#DCE0DA] bg-white px-3.5 py-2.5 text-sm text-[#141A15] focus:border-[#0F3D1E] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="checkout-name"
                    className="mb-1 block text-xs font-semibold text-[#141A15]"
                  >
                    Seu nome
                  </label>
                  <input
                    id="checkout-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Nome completo"
                    className="w-full rounded-xl border border-[#DCE0DA] bg-white px-3.5 py-2.5 text-sm text-[#141A15] focus:border-[#0F3D1E] focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {error && (
              <p className="rounded-xl bg-[#FEF2F2] px-3.5 py-2.5 text-xs font-medium text-[#B91C1C]">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-xl bg-[#0F3D1E] px-4 py-3.5 text-sm font-semibold text-white transition hover:bg-[#174E2A] disabled:opacity-60"
            >
              {submitting
                ? 'Enviando pedido...'
                : `Confirmar pedido · ${formatBRL(total)}`}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

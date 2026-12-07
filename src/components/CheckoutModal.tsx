import {
  AlertCircle,
  Award,
  Banknote,
  CheckCircle2,
  CreditCard,
  MapPin,
  QrCode,
  Store,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { CartItem, CustomerProfile, OrderRecord } from '../types/domain';
import {
  calculateLoyaltyPoints,
  formatBRL,
  formatCPFInput,
  isValidCPF,
  stripCPF,
} from '../utils/format';
import { Button, Input, ModalSheet, SegmentedControl, SegmentOption } from './ui';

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

const DELIVERY_OPTIONS: readonly SegmentOption<'entrega' | 'retirada'>[] = [
  { id: 'entrega', label: 'Entrega', icon: <MapPin className="h-4 w-4" /> },
  { id: 'retirada', label: 'Retirada no balcão', icon: <Store className="h-4 w-4" /> },
];

const PAYMENT_OPTIONS: readonly SegmentOption<'pix' | 'cartao' | 'dinheiro'>[] = [
  { id: 'pix', label: 'Pix', icon: <QrCode className="h-4 w-4" /> },
  { id: 'cartao', label: 'Cartão', icon: <CreditCard className="h-4 w-4" /> },
  { id: 'dinheiro', label: 'Dinheiro', icon: <Banknote className="h-4 w-4" /> },
];

const PAYMENT_LABEL: Record<OrderRecord['paymentMethod'], string> = {
  pix: 'Pix',
  cartao: 'Cartão',
  dinheiro: 'Dinheiro',
};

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

  const total = items.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const totalCount = items.reduce((acc, item) => acc + item.quantity, 0);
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
      setError('Confira seu CPF: digite os 11 números para registrar o pedido e somar pontos.');
      return;
    }
    if (!name.trim()) {
      setError('Digite seu nome para identificarmos seu pedido no preparo.');
      return;
    }
    if (deliveryType === 'entrega' && !address.trim()) {
      setError('Digite o endereço completo (rua, número e bairro) para a entrega.');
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
      setError('Não conseguimos enviar seu pedido agora. Tente novamente em instantes.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <ModalSheet
      isOpen={isOpen}
      onClose={onClose}
      titleId="checkout-modal-title"
      title={confirmedOrder ? 'Pedido confirmado' : 'Fechar pedido'}
    >
      {confirmedOrder ? (
        <div className="space-y-5 p-6">
          <div className="flex items-start gap-3.5 rounded-card border border-brand-border bg-brand-soft p-4">
            <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-brand" />
            <div>
              <p className="text-xs font-semibold text-brand">
                Pedido #{confirmedOrder.id}
              </p>
              <h3 className="font-display mt-0.5 text-lg font-bold text-ink-primary">
                Já recebemos seu pedido!
              </h3>
              <p className="mt-1 text-sm text-ink-secondary">
                Você pode acompanhar o andamento a qualquer momento na aba Pedidos.
              </p>
            </div>
          </div>

          <dl className="divide-y divide-border-subtle rounded-card border border-border-subtle bg-surface-page px-4 py-2 text-sm">
            <div className="flex items-center justify-between py-2.5">
              <dt className="text-ink-secondary">Recebimento</dt>
              <dd className="font-semibold text-ink-primary">
                {confirmedOrder.deliveryType === 'entrega' ? 'Entrega' : 'Retirada no balcão'}
              </dd>
            </div>
            {confirmedOrder.address && (
              <div className="flex items-start justify-between gap-4 py-2.5">
                <dt className="shrink-0 text-ink-secondary">Endereço</dt>
                <dd className="text-right font-medium text-ink-primary">
                  {confirmedOrder.address}
                </dd>
              </div>
            )}
            <div className="flex items-center justify-between py-2.5">
              <dt className="text-ink-secondary">Pagamento</dt>
              <dd className="font-semibold text-ink-primary">
                {PAYMENT_LABEL[confirmedOrder.paymentMethod]}
              </dd>
            </div>
            <div className="flex items-baseline justify-between py-2.5">
              <dt className="font-semibold text-ink-primary">Total</dt>
              <dd className="price-num text-lg font-extrabold text-brand">
                {formatBRL(confirmedOrder.total)}
              </dd>
            </div>
          </dl>

          {confirmedOrder.pointsEarned > 0 && (
            <div className="flex items-center justify-between rounded-control border border-loyalty-border bg-loyalty-soft px-4 py-3 text-sm font-semibold text-loyalty-ink">
              <span className="inline-flex items-center gap-2">
                <Award className="h-4 w-4 text-loyalty-gold" />
                Pontos somados ao seu CPF
              </span>
              <span className="price-num font-bold">+{confirmedOrder.pointsEarned} pts</span>
            </div>
          )}

          <Button variant="primary" size="lg" fullWidth onClick={onClose}>
            Voltar ao cardápio
          </Button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex-1 space-y-5 overflow-y-auto p-5 sm:p-6">
          {/* Resumo transparente do que está sendo comprado */}
          <div className="rounded-card border border-border-subtle bg-surface-page p-4">
            <div className="flex items-baseline justify-between border-b border-border-subtle pb-2.5">
              <span className="text-xs font-semibold text-ink-secondary">
                Resumo ({totalCount} {totalCount === 1 ? 'item' : 'itens'})
              </span>
              <span className="price-num text-lg font-extrabold text-brand">
                {formatBRL(total)}
              </span>
            </div>
            <ul className="mt-2.5 max-h-28 space-y-1.5 overflow-y-auto text-xs">
              {items.map((item) => (
                <li
                  key={`${item.product.id}-${item.notes ?? ''}`}
                  className="flex items-baseline justify-between gap-3"
                >
                  <span className="truncate text-ink-primary">
                    <strong className="price-num font-semibold">{item.quantity}x</strong>{' '}
                    {item.product.name}
                  </span>
                  <span className="price-num shrink-0 font-semibold text-ink-secondary">
                    {formatBRL(item.product.price * item.quantity)}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* 1. Como vai receber */}
          <div className="space-y-2">
            <span className="block text-xs font-semibold text-ink-primary">
              Como você quer receber?
            </span>
            <SegmentedControl
              ariaLabel="Modalidade de recebimento"
              options={DELIVERY_OPTIONS}
              value={deliveryType}
              onChange={setDeliveryType}
              fullWidth
            />
          </div>

          {deliveryType === 'entrega' ? (
            <Input
              id="checkout-address"
              label="Endereço completo para entrega"
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Rua, número, bairro e complemento"
              autoComplete="street-address"
            />
          ) : (
            <p className="rounded-control border border-brand-border bg-brand-soft px-3.5 py-2.5 text-xs font-medium text-brand">
              Seu pedido será separado para retirada direto no balcão da Lileamar.
            </p>
          )}

          {/* 2. Como vai pagar */}
          <div className="space-y-2">
            <div className="flex items-baseline justify-between">
              <span className="text-xs font-semibold text-ink-primary">Forma de pagamento</span>
              <span className="text-xs text-ink-secondary">
                {deliveryType === 'entrega' ? 'Pago na entrega' : 'Pago na retirada'}
              </span>
            </div>
            <SegmentedControl
              ariaLabel="Forma de pagamento"
              options={PAYMENT_OPTIONS}
              value={paymentMethod}
              onChange={setPaymentMethod}
              fullWidth
            />
          </div>

          {/* 3. Identificação e pontos */}
          <div className="space-y-3 rounded-card border border-border-subtle bg-surface-page p-4">
            <div className="flex items-start justify-between gap-3">
              <p className="text-xs leading-relaxed text-ink-secondary">
                Identifique seu pedido com CPF e nome
                {pointsEarned > 0 ? (
                  <>
                    {' '}e garanta{' '}
                    <strong className="price-num font-bold text-loyalty-ink">
                      +{pointsEarned} pontos
                    </strong>{' '}
                    no Programa Fidelidade.
                  </>
                ) : (
                  '.'
                )}
              </p>
              {pointsEarned > 0 && (
                <Award className="h-4 w-4 shrink-0 text-loyalty-gold" />
              )}
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <Input
                id="checkout-cpf"
                label="Seu CPF"
                type="text"
                inputMode="numeric"
                value={cpf}
                onChange={(e) => setCpf(formatCPFInput(e.target.value))}
                placeholder="000.000.000-00"
              />
              <Input
                id="checkout-name"
                label="Seu nome"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Como chamamos você"
                autoComplete="name"
              />
            </div>
          </div>

          {error && (
            <div
              role="alert"
              className="flex items-start gap-2.5 rounded-control border border-danger-border bg-danger-soft px-3.5 py-3 text-xs font-medium text-danger"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <Button
            type="submit"
            variant="primary"
            size="lg"
            fullWidth
            disabled={submitting}
            className="justify-between"
          >
            <span>{submitting ? 'Enviando seu pedido...' : 'Confirmar pedido'}</span>
            <span className="price-num text-base font-extrabold">{formatBRL(total)}</span>
          </Button>
        </form>
      )}
    </ModalSheet>
  );
}

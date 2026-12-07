import { Award, CheckCircle2 } from 'lucide-react';
import { useState } from 'react';
import { BRAND_ASSETS } from '../data/catalogSnapshot';
import { CustomerProfile } from '../types/domain';
import { formatBRL, pointsToBRL } from '../utils/format';
import { ModalSheet } from './ui';

interface LoyaltyModalProps {
  isOpen: boolean;
  customer: CustomerProfile | null;
  onClose: () => void;
}

export function LoyaltyModal({ isOpen, customer, onClose }: LoyaltyModalProps) {
  const [simulatedSpend, setSimulatedSpend] = useState(50);

  const simulatedPoints = Math.floor(simulatedSpend);
  const simulatedCredit = pointsToBRL(simulatedPoints);

  return (
    <ModalSheet
      isOpen={isOpen}
      onClose={onClose}
      titleId="loyalty-modal-title"
      headerTone="brand"
      title={
        <span className="inline-flex items-center gap-2">
          <Award className="h-5 w-5 text-loyalty-accent" />
          <span>Programa Fidelidade</span>
        </span>
      }
    >
      <div className="flex-1 space-y-5 overflow-y-auto p-5 sm:p-6">
        <div className="overflow-hidden rounded-card border border-border-subtle bg-brand-dark">
          <img
            src={BRAND_ASSETS.loyaltyBannerUrl}
            alt="Programa Fidelidade Lileamar"
            className="h-44 w-full object-contain p-2"
          />
        </div>

        {customer && (
          <div className="rounded-card border border-loyalty-border bg-loyalty-soft p-4">
            <p className="text-xs font-semibold text-loyalty-ink">Seu saldo acumulado</p>
            <div className="mt-1 flex items-baseline justify-between gap-2">
              <span className="price-num text-2xl font-extrabold text-ink-primary">
                {customer.loyaltyPoints} pts
              </span>
              <span className="price-num text-sm font-bold text-loyalty-ink">
                Vale {formatBRL(customer.loyaltyBalanceBRL)}
              </span>
            </div>
          </div>
        )}

        <div className="space-y-2.5">
          <h3 className="font-display text-sm font-bold text-ink-primary">Regras diretas</h3>
          <ul className="space-y-2 text-sm text-ink-secondary">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
              <span>
                Valem pontos todos os salgados fritos e assados marcados com o selo dourado.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
              <span>
                Cada <strong className="price-num text-ink-primary">R$ 1,00</strong> nesses itens
                soma <strong className="price-num text-ink-primary">1 ponto (R$ 0,10)</strong> no
                seu CPF.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
              <span>
                Ao completar <strong className="price-num text-ink-primary">100 pontos (R$ 10,00)</strong>,
                o resgate fica liberado para usar no pedido.
              </span>
            </li>
          </ul>
        </div>

        <div className="rounded-card border border-border-subtle bg-surface-page p-4">
          <div className="flex items-center justify-between text-xs font-semibold text-ink-primary">
            <label htmlFor="loyalty-simulator-range">Simule quanto você ganha</label>
            <span className="price-num text-sm font-bold text-brand">
              Pedido de {formatBRL(simulatedSpend)}
            </span>
          </div>
          <input
            id="loyalty-simulator-range"
            type="range"
            min={10}
            max={200}
            step={5}
            value={simulatedSpend}
            onChange={(e) => setSimulatedSpend(Number(e.target.value))}
            className="mt-3 h-2 w-full cursor-pointer accent-brand"
          />
          <div className="mt-2.5 flex items-center justify-between text-xs text-ink-secondary">
            <span>
              Pontos: <strong className="price-num text-loyalty-ink">+{simulatedPoints} pts</strong>
            </span>
            <span>
              Crédito: <strong className="price-num text-loyalty-ink">{formatBRL(simulatedCredit)}</strong>
            </span>
          </div>
        </div>
      </div>
    </ModalSheet>
  );
}

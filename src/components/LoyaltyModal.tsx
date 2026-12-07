import { Award, CheckCircle2, X } from 'lucide-react';
import { useState } from 'react';
import { BRAND_ASSETS } from '../data/catalogSnapshot';
import { CustomerProfile } from '../types/domain';
import { formatBRL, pointsToBRL } from '../utils/format';

interface LoyaltyModalProps {
  isOpen: boolean;
  customer: CustomerProfile | null;
  onClose: () => void;
}

export function LoyaltyModal({ isOpen, customer, onClose }: LoyaltyModalProps) {
  const [simulatedSpend, setSimulatedSpend] = useState(50);

  if (!isOpen) return null;

  const simulatedPoints = Math.floor(simulatedSpend);
  const simulatedCredit = pointsToBRL(simulatedPoints);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="loyalty-modal-title"
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/55 p-0 backdrop-blur-[2px] sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        className="animate-modal-in flex max-h-[90vh] w-full max-w-lg flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#E5E7E2] bg-[#0F3D1E] px-6 py-4 text-white">
          <div className="flex items-center gap-2">
            <Award className="h-5 w-5 text-[#FDE68A]" />
            <h2 id="loyalty-modal-title" className="font-display text-lg font-bold">
              Programa Fidelidade Lileamar
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar programa de fidelidade"
            className="flex h-8 w-8 items-center justify-center rounded-full text-white/80 hover:bg-white/15 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 space-y-5 overflow-y-auto p-6">
          <div className="overflow-hidden rounded-2xl border border-[#E5E7E2] bg-[#F8F7F4]">
            <img
              src={BRAND_ASSETS.loyaltyBannerUrl}
              alt="Programa Fidelidade Lileamar"
              className="h-44 w-full object-cover"
            />
          </div>

          {customer && (
            <div className="rounded-2xl border border-[#FDE68A] bg-[#FEF7E0] p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-[#92400E]">
                Seu saldo atual
              </p>
              <div className="mt-1 flex items-baseline justify-between">
                <span className="font-display text-2xl font-bold text-[#141A15]">
                  {customer.loyaltyPoints} pontos
                </span>
                <span className="text-sm font-semibold text-[#0F3D1E]">
                  Equivalente a {formatBRL(customer.loyaltyBalanceBRL)}
                </span>
              </div>
            </div>
          )}

          <div className="space-y-2.5">
            <h3 className="font-display text-sm font-bold text-[#141A15]">Como funciona</h3>
            <ul className="space-y-2 text-sm text-[#525E54]">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0F3D1E]" />
                <span>
                  Todos os salgados fritos e assados marcados com o selo de pontos participam do
                  programa.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0F3D1E]" />
                <span>
                  A cada <strong>R$ 1,00</strong> gasto nesses itens, você acumula{' '}
                  <strong>1 ponto (R$ 0,10)</strong> vinculado ao seu CPF.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0F3D1E]" />
                <span>
                  Ao atingir <strong>100 pontos (R$ 10,00)</strong>, o resgate fica liberado
                  diretamente no seu pedido.
                </span>
              </li>
            </ul>
          </div>

          <div className="rounded-2xl border border-[#E5E7E2] bg-[#FAF9F6] p-4">
            <div className="flex items-center justify-between text-xs font-semibold text-[#141A15]">
              <span>Simulador de pontos</span>
              <span className="text-[#0F3D1E]">Pedido de {formatBRL(simulatedSpend)}</span>
            </div>
            <input
              type="range"
              min={10}
              max={200}
              step={5}
              value={simulatedSpend}
              onChange={(e) => setSimulatedSpend(Number(e.target.value))}
              className="mt-3 w-full accent-[#0F3D1E]"
            />
            <div className="mt-2 flex items-center justify-between text-xs text-[#525E54]">
              <span>Você acumula: <strong className="text-[#0F3D1E]">+{simulatedPoints} pts</strong></span>
              <span>Crédito gerado: <strong className="text-[#0F3D1E]">{formatBRL(simulatedCredit)}</strong></span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

import { ArrowRight, Award } from 'lucide-react';
import { CustomerProfile } from '../types/domain';
import { formatBRL } from '../utils/format';

interface LoyaltyBannerProps {
  customer: CustomerProfile | null;
  onOpenDetails: () => void;
}

export function LoyaltyBanner({ customer, onOpenDetails }: LoyaltyBannerProps) {
  const points = customer?.loyaltyPoints ?? 0;
  const progressPct = Math.min(100, Math.round((points / 100) * 100));

  return (
    <section
      aria-label="Programa de Fidelidade Lileamar"
      className="overflow-hidden rounded-2xl border border-[#19542C] bg-gradient-to-br from-[#0F3D1E] via-[#144B26] to-[#1A5D30] p-5 text-white shadow-sm sm:p-6"
    >
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-[#FDE68A]/30 bg-[#FDE68A]/10 px-3 py-1 text-xs font-semibold text-[#FDE68A]">
            <Award className="h-3.5 w-3.5" />
            Programa Fidelidade Lileamar
          </div>
          <h1 className="font-display text-xl font-bold tracking-tight text-white sm:text-2xl">
            {customer
              ? `Você tem ${points} pontos acumulados`
              : 'Ganhe pontos em cada salgado pedido'}
          </h1>
          <p className="max-w-xl text-sm leading-relaxed text-[#D0E4D6]">
            A cada R$ 1,00 em salgados participantes você acumula R$ 0,10 de crédito. Ao completar
            100 pontos, o resgate fica disponível direto no seu pedido.
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenDetails}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#FDE68A] px-4 py-2.5 text-sm font-semibold text-[#0F3D1E] transition hover:bg-[#FCD34D]"
        >
          {customer ? 'Ver meu saldo' : 'Como funciona'}
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>

      {customer && (
        <div className="mt-4 rounded-xl bg-black/20 p-3">
          <div className="mb-1.5 flex items-center justify-between text-xs text-[#D0E4D6]">
            <span>Progresso para o próximo resgate (100 pts)</span>
            <span className="font-semibold text-[#FDE68A]">
              {points}/100 pts ({formatBRL(customer.loyaltyBalanceBRL)})
            </span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-white/15">
            <div
              className="h-full rounded-full bg-[#FDE68A] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      )}
    </section>
  );
}

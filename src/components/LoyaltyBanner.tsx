import { ArrowRight, Award, Sparkles } from 'lucide-react';
import { BRAND_ASSETS } from '../data/catalogSnapshot';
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
      className="animate-fade-up group overflow-hidden rounded-2xl border border-[#19542C] bg-gradient-to-br from-[#0F3D1E] via-[#144B26] to-[#1A5D30] text-white shadow-sm"
    >
      <div className="grid grid-cols-1 sm:grid-cols-[240px_1fr]">
        <button
          type="button"
          onClick={onOpenDetails}
          aria-label="Ampliar arte do Programa Fidelidade"
          className="relative flex h-44 w-full items-center justify-center overflow-hidden bg-[#0A2914] text-left focus:outline-none sm:h-full"
        >
          <img
            src={BRAND_ASSETS.loyaltyBannerUrl}
            alt="Programa Fidelidade Lileamar"
            className="h-full w-full object-contain p-2 transition-transform duration-500 group-hover:scale-105"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent sm:bg-gradient-to-r sm:from-transparent sm:to-[#0F3D1E]/35" />
          <span className="absolute bottom-2.5 left-2.5 inline-flex items-center gap-1 rounded-full bg-black/65 px-2.5 py-1 text-[11px] font-semibold text-[#FDE68A] backdrop-blur-xs">
            <Sparkles className="h-3 w-3" />
            100 pts = Resgate
          </span>
        </button>

        <div className="flex flex-col justify-between p-5">
          <div className="space-y-2">
            <div className="inline-flex w-fit items-center gap-1.5 whitespace-nowrap rounded-full border border-[#FDE68A]/30 bg-[#FDE68A]/10 px-3 py-1 text-xs font-semibold text-[#FDE68A]">
              <Award className="h-3.5 w-3.5 shrink-0" />
              <span>Programa Fidelidade Lileamar</span>
            </div>

            <h2 className="font-display text-lg font-bold tracking-tight text-white sm:text-xl">
              {customer
                ? `Você já tem ${points} pontos acumulados`
                : 'Ganhe pontos a cada salgado pedido'}
            </h2>

            <p className="text-sm leading-relaxed text-[#D0E4D6]">
              A cada R$ 1,00 nos itens participantes você acumula R$ 0,10 em crédito. Ao completar
              100 pontos, o resgate é liberado direto no seu pedido.
            </p>
          </div>

          {customer && (
            <div className="mt-4 rounded-xl bg-black/20 p-3">
              <div className="mb-1.5 flex items-center justify-between text-xs text-[#D0E4D6]">
                <span>Progresso para o próximo resgate</span>
                <span className="font-semibold text-[#FDE68A]">
                  {points}/100 pts ({formatBRL(customer.loyaltyBalanceBRL)})
                </span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-white/15">
                <div
                  className="h-full rounded-full bg-[#FDE68A] transition-all duration-500"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>
          )}

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onOpenDetails}
              className="inline-flex items-center gap-2 rounded-xl bg-[#FDE68A] px-4 py-2 text-xs font-semibold text-[#0F3D1E] transition-all hover:bg-[#FCD34D] active:scale-95"
            >
              {customer ? 'Simular e ver regras' : 'Simular pontos e regras'}
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

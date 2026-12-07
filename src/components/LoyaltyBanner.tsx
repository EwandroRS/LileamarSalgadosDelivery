import { ArrowRight, Award } from 'lucide-react';
import { BRAND_ASSETS } from '../data/catalogSnapshot';
import { CustomerProfile } from '../types/domain';
import { formatBRL } from '../utils/format';
import { Badge, Button } from './ui';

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
      className="overflow-hidden rounded-card border border-loyalty-border bg-loyalty-soft shadow-card"
    >
      <div className="grid grid-cols-1 sm:grid-cols-12">
        <button
          type="button"
          onClick={onOpenDetails}
          aria-label="Ver detalhes do Programa Fidelidade"
          className="relative flex h-40 w-full items-center justify-center overflow-hidden border-b border-loyalty-border bg-brand-dark sm:col-span-4 sm:h-full sm:border-b-0 sm:border-r"
        >
          <img
            src={BRAND_ASSETS.loyaltyBannerUrl}
            alt="Programa Fidelidade Lileamar"
            className="h-full w-full object-contain p-2"
          />
        </button>

        <div className="flex flex-col justify-between gap-4 p-4 sm:col-span-8 sm:p-5">
          <div className="space-y-1.5">
            <Badge variant="loyalty">
              <Award className="h-3.5 w-3.5 shrink-0 text-loyalty-gold" />
              Programa Fidelidade · 100 pts = R$ 10,00
            </Badge>

            <h2 className="font-display text-base font-bold tracking-tight text-ink-primary sm:text-lg">
              {customer
                ? `Você tem ${points} pontos guardados no seu CPF`
                : 'Seus salgados valem pontos e viram desconto'}
            </h2>

            <p className="text-sm leading-relaxed text-ink-secondary">
              Cada R$ 1,00 nos salgados participantes soma 1 ponto (R$ 0,10 em crédito). Juntou 100
              pontos, libera o resgate.
            </p>
          </div>

          {customer && (
            <div className="rounded-control border border-loyalty-border bg-surface-card p-3">
              <div className="mb-1.5 flex items-center justify-between text-xs text-ink-secondary">
                <span>Falta pouco para o próximo resgate</span>
                <span className="price-num font-bold text-loyalty-ink">
                  {points}/100 pts ({formatBRL(customer.loyaltyBalanceBRL)})
                </span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-loyalty-soft">
                <div
                  className="h-full rounded-full bg-loyalty-gold transition-[width] duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>
          )}

          <div>
            <Button variant="secondary" size="sm" onClick={onOpenDetails}>
              <span>{customer ? 'Simular pontos e ver regras' : 'Como funciona e simulador'}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

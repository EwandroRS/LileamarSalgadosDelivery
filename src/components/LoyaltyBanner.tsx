import { Award } from 'lucide-react';
import { CATALOG_PRODUCTS } from '../data/catalogSnapshot';
import { CustomerProfile } from '../types/domain';
import { formatBRL } from '../utils/format';
import { Button } from './ui';

interface LoyaltyBannerProps {
  customer: CustomerProfile | null;
  onOpenDetails: () => void;
}

const COXINHA_PHOTO_URL =
  CATALOG_PRODUCTS.find((item) => item.id === 'coxinha-de-frango-com-catupiry')?.imageUrl ??
  CATALOG_PRODUCTS.find((item) => item.id === 'coxinha-frango')?.imageUrl ??
  '';

const REWARD_TARGET_POINTS = 100;

export function LoyaltyBanner({ customer, onOpenDetails }: LoyaltyBannerProps) {
  const points = customer?.loyaltyPoints ?? 0;
  const remainingPoints = Math.max(0, REWARD_TARGET_POINTS - points);
  const canRedeem = Boolean(customer && points >= REWARD_TARGET_POINTS);
  const progressPct = Math.min(100, Math.round((points / REWARD_TARGET_POINTS) * 100));

  return (
    <section
      aria-labelledby="loyalty-banner-heading"
      className="overflow-hidden rounded-card border border-brand-hover bg-brand text-ink-inverse"
    >
      <div className="flex flex-col sm:flex-row sm:items-stretch">
        {/* Desktop/tablet: foto da coxinha preenchendo 100% da lateral sem letterbox */}
        {COXINHA_PHOTO_URL && (
          <div className="hidden shrink-0 sm:block sm:w-40 md:w-44">
            <img
              src={COXINHA_PHOTO_URL}
              alt="Coxinha dourada e crocante da Lileamar"
              className="h-full w-full object-cover object-center"
            />
          </div>
        )}

        <div className="flex flex-1 flex-col justify-between gap-3.5 p-4 sm:p-5">
          <div className="flex items-start gap-3.5">
            {/* Mobile: miniatura compacta para não empurrar o cardápio para fora da dobra */}
            {COXINHA_PHOTO_URL && (
              <img
                src={COXINHA_PHOTO_URL}
                alt="Coxinha dourada e crocante da Lileamar"
                className="h-16 w-16 shrink-0 rounded-control object-cover object-center sm:hidden"
              />
            )}

            <div className="min-w-0 flex-1 space-y-1">
              {customer ? (
                <>
                  <h2
                    id="loyalty-banner-heading"
                    className="font-display text-base font-extrabold tracking-tight text-ink-inverse sm:text-lg"
                  >
                    {canRedeem ? (
                      <>
                        <span className="price-num text-loyalty-accent">R$ 10,00</span> de desconto
                        liberado ({points} pts)
                      </>
                    ) : (
                      <>
                        <span className="price-num text-loyalty-accent">
                          {points} de {REWARD_TARGET_POINTS}
                        </span>{' '}
                        pontos acumulados
                      </>
                    )}
                  </h2>
                  <p className="text-xs leading-relaxed text-brand-on-dark sm:text-sm">
                    {canRedeem
                      ? `Seu saldo atual vale ${formatBRL(customer.loyaltyBalanceBRL)} para usar no pedido.`
                      : `Faltam ${remainingPoints} ${remainingPoints === 1 ? 'ponto' : 'pontos'} para liberar R$ 10,00 de desconto (R$ 1,00 = 1 ponto).`}
                  </p>
                </>
              ) : (
                <>
                  <h2
                    id="loyalty-banner-heading"
                    className="font-display text-base font-extrabold tracking-tight text-ink-inverse sm:text-lg"
                  >
                    Junte 100 pontos e ganhe{' '}
                    <span className="price-num text-loyalty-accent">R$ 10,00</span> de desconto
                  </h2>
                  <p className="text-xs leading-relaxed text-brand-on-dark sm:text-sm">
                    Cada R$ 1,00 nos salgados vale 1 ponto no seu CPF.
                  </p>
                </>
              )}
            </div>
          </div>

          {customer && (
            <div className="space-y-1.5">
              <div
                role="progressbar"
                aria-label="Progresso até 100 pontos no Programa Fidelidade"
                aria-valuemin={0}
                aria-valuemax={REWARD_TARGET_POINTS}
                aria-valuenow={Math.min(points, REWARD_TARGET_POINTS)}
                className="h-2 w-full overflow-hidden rounded-full bg-brand-dark"
              >
                <div
                  className="progress-fill h-full rounded-full bg-loyalty-accent"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3">
            <Button variant="loyalty" size="md" onClick={onOpenDetails}>
              <Award className="h-4 w-4 shrink-0" />
              <span>
                {customer
                  ? canRedeem
                    ? 'Ver como resgatar'
                    : 'Simular pontos'
                  : 'Ver como funciona'}
              </span>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Configuração centralizada da animação de abertura (Splash Screen).
 *
 * Como alterar a frequência de exibição:
 * - `SPLASH_FULL_TTL_HOURS`: intervalo (em horas) para reexibir a coreografia completa
 *   após a última abertura completa salva em `localStorage`. Padrão: 12 horas.
 * - `SPLASH_REPEAT_MODE`: comportamento quando o cliente volta antes de `SPLASH_FULL_TTL_HOURS`
 *   (em navegação normal, não reload):
 *     - `'short'` (padrão): exibe fade rápido da logo completa (<= 320 ms).
 *     - `'skip'`: não exibe splash em visitas repetidas dentro da janela de TTL.
 *   Nota: recarregamentos da página (`navigation.type === 'reload'`) nunca exibem splash.
 */
export type SplashRepeatMode = 'short' | 'skip';
export type SplashRunMode = 'full' | 'short' | 'skip';

export const SPLASH_STORAGE_KEY = 'lileamar_splash_last_full_v1';
export const SPLASH_FULL_TTL_HOURS = 12;
export const SPLASH_REPEAT_MODE: SplashRepeatMode = 'short';

export const SPLASH_TIMINGS_MS = {
  /** Fim da coreografia completa + pausa curta de leitura (1.380 ms + 240 ms) */
  fullEntranceHold: 1620,
  /** Duração total da versão curta em visitas dentro de 12 h (<= 320 ms) */
  shortHold: 180,
  /** Duração da transição de saída no modo completo */
  fullExit: 260,
  /** Duração da transição de saída rápida (modo curto, reduced-motion ou skip manual) */
  quickExit: 130,
  /** Duração de exibição sob prefers-reduced-motion */
  reducedMotionHold: 240,
  /** Timeout máximo para aguardar fontes + foto principal do hero */
  appReadyTimeout: 4000,
  /** Failsafe absoluto caso algum script falhe */
  hardFailsafe: 6000,
} as const;

export const SPLASH_HERO_PRIMARY_PRODUCT_ID = 'pastel-carne';

export const SPLASH_LOGO_VIEWBOX = {
  width: 499,
  height: 166,
  aspectRatio: '499 / 166',
} as const;

export const SPLASH_LAYER_PATHS = {
  base: '/splash/base.webp',
  ring: '/splash/ring.webp',
  wordmark: '/splash/wordmark.webp',
  salgados: '/splash/salgados.webp',
  since: '/splash/since.webp',
  patchRing: '/splash/patch-ring.webp',
  patchWordmark: '/splash/patch-wordmark.webp',
  patchSalgados: '/splash/patch-salgados.webp',
  patchSince: '/splash/patch-since.webp',
  fullLogoFallback: '/logo-lileamar.png',
} as const;

export const SPLASH_FULL_LAYER_LIST: readonly string[] = [
  SPLASH_LAYER_PATHS.base,
  SPLASH_LAYER_PATHS.ring,
  SPLASH_LAYER_PATHS.wordmark,
  SPLASH_LAYER_PATHS.salgados,
  SPLASH_LAYER_PATHS.since,
  SPLASH_LAYER_PATHS.patchRing,
  SPLASH_LAYER_PATHS.patchWordmark,
  SPLASH_LAYER_PATHS.patchSalgados,
  SPLASH_LAYER_PATHS.patchSince,
];

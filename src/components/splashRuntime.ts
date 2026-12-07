export {
  SPLASH_FULL_TTL_HOURS,
  SPLASH_HERO_PRIMARY_PRODUCT_ID,
  SPLASH_REPEAT_MODE,
  SPLASH_STORAGE_KEY,
  SPLASH_TIMINGS_MS,
} from './splashConfig';
export type { SplashRepeatMode, SplashRunMode } from './splashConfig';

export interface SPLASH_RunStateWindow {
  __LILEAMAR_SPLASH_DECODE__?: Promise<number>;
}

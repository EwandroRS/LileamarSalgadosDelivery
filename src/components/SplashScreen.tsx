import { useEffect } from 'react';
import { CATALOG_PRODUCTS } from '../data/catalogSnapshot';
import {
  SPLASH_HERO_PRIMARY_PRODUCT_ID,
  SPLASH_RunStateWindow,
  SPLASH_TIMINGS_MS,
  SplashRunMode,
} from './splashRuntime';

function waitForHeroImage(url: string | undefined): Promise<void> {
  if (!url) return Promise.resolve();
  return new Promise((resolve) => {
    const img = new Image();
    const done = () => resolve();
    img.onload = done;
    img.onerror = done;
    img.src = url;
    if (img.complete) {
      resolve();
    }
  });
}

function waitForFonts(): Promise<void> {
  if (typeof document === 'undefined' || !('fonts' in document)) {
    return Promise.resolve();
  }
  return document.fonts.ready.then(() => undefined).catch(() => undefined);
}

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => {
    window.setTimeout(resolve, ms);
  });
}

export function releaseAppFromSplash(splashEl: HTMLElement | null): void {
  document.documentElement.classList.remove('splash-lock');
  const rootEl = document.getElementById('root');
  if (rootEl) {
    rootEl.removeAttribute('inert');
    rootEl.removeAttribute('aria-hidden');
  }
  if (splashEl && splashEl.parentNode) {
    splashEl.parentNode.removeChild(splashEl);
  }
}

export function SplashScreen() {
  useEffect(() => {
    const win = window as unknown as SPLASH_RunStateWindow;
    const splashEl = document.getElementById('lileamar-splash');

    if (!splashEl) {
      releaseAppFromSplash(null);
      return;
    }

    const mode: SplashRunMode =
      (splashEl.getAttribute('data-mode') as SplashRunMode | null) ?? 'full';

    if (mode === 'skip') {
      releaseAppFromSplash(splashEl);
      return;
    }

    let disposed = false;
    let exiting = false;
    let exitTimer: number | undefined;
    let waitIndicatorTimer: number | undefined;

    const prefersReducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const triggerExit = (quick: boolean) => {
      if (exiting || disposed) return;
      exiting = true;

      if (waitIndicatorTimer !== undefined) {
        window.clearTimeout(waitIndicatorTimer);
      }

      // Libera a árvore do app imediatamente ao iniciar o fade-out para não atrasar clique
      document.documentElement.classList.remove('splash-lock');
      const rootEl = document.getElementById('root');
      if (rootEl) {
        rootEl.removeAttribute('inert');
        rootEl.removeAttribute('aria-hidden');
      }

      if (quick || prefersReducedMotion || mode === 'short') {
        splashEl.setAttribute('data-quick-exit', 'true');
      }
      splashEl.setAttribute('data-exiting', 'true');

      const exitMs =
        quick || prefersReducedMotion || mode === 'short'
          ? SPLASH_TIMINGS_MS.quickExit
          : SPLASH_TIMINGS_MS.fullExit;

      exitTimer = window.setTimeout(() => {
        releaseAppFromSplash(splashEl);
      }, exitMs + 30);
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        triggerExit(true);
      }
    };

    const onPointerSkip = () => {
      triggerExit(true);
    };

    window.addEventListener('keydown', onKeyDown);
    splashEl.addEventListener('click', onPointerSkip);

    const decodePromise: Promise<number> =
      win.__LILEAMAR_SPLASH_DECODE__ ?? Promise.resolve(performance.now());

    const heroImageUrl = CATALOG_PRODUCTS.find(
      (item) => item.id === SPLASH_HERO_PRIMARY_PRODUCT_ID
    )?.imageUrl;

    const appAssetsReady = Promise.race([
      Promise.all([waitForFonts(), waitForHeroImage(heroImageUrl)]).then(() => undefined),
      delay(SPLASH_TIMINGS_MS.appReadyTimeout),
    ]);

    const holdDuration = prefersReducedMotion
      ? SPLASH_TIMINGS_MS.reducedMotionHold
      : mode === 'short'
        ? SPLASH_TIMINGS_MS.shortHold
        : SPLASH_TIMINGS_MS.fullEntranceHold;

    const choreographyFinished = decodePromise.then((decodeTimestamp) => {
      const elapsedSinceDecode = Math.max(0, performance.now() - decodeTimestamp);
      const remainingHold = Math.max(0, holdDuration - elapsedSinceDecode);

      if (mode === 'full' && !prefersReducedMotion) {
        waitIndicatorTimer = window.setTimeout(() => {
          if (!exiting && !disposed) {
            splashEl.setAttribute('data-waiting', 'true');
          }
        }, remainingHold + 60);
      }

      return delay(remainingHold);
    });

    Promise.all([choreographyFinished, appAssetsReady]).then(() => {
      if (!disposed) {
        triggerExit(mode === 'short' || prefersReducedMotion);
      }
    });

    return () => {
      disposed = true;
      window.removeEventListener('keydown', onKeyDown);
      splashEl.removeEventListener('click', onPointerSkip);
      if (exitTimer !== undefined) window.clearTimeout(exitTimer);
      if (waitIndicatorTimer !== undefined) window.clearTimeout(waitIndicatorTimer);
    };
  }, []);

  return null;
}

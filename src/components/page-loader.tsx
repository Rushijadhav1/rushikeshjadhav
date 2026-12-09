import { useEffect, useState } from "react";
import { setScrollLocked } from "@/lib/smooth-scroll";

const LOADER_STORAGE_KEY = "portfolio_loaded";
const COUNT_DURATION_MS = 1000;
const ASSET_TIMEOUT_MS = 4000;
const HOLD_AT_100_MS = 240;
const EXIT_DURATION_MS = 900;

type PageLoaderProps = {
  preloadUrls: string[];
  onRevealStart: () => void;
  onComplete: () => void;
};

function preloadImage(src: string): Promise<void> {
  return new Promise((resolve) => {
    const img = new Image();
    let settled = false;
    const done = () => {
      if (settled) return;
      settled = true;
      resolve();
    };
    img.onload = () => {
      if (typeof img.decode === "function") {
        img.decode().catch(() => {}).finally(done);
      } else {
        done();
      }
    };
    img.onerror = done;
    img.src = src;
  });
}

/**
 * First-visit studio curtain preloader with a 0-100 progress counter synced to asset readiness.
 */
export function PageLoader({ preloadUrls, onRevealStart, onComplete }: PageLoaderProps) {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let raf = 0;
    let holdTimer = 0;
    let exitTimer = 0;
    let safetyTimer = 0;
    let countDone = false;
    let assetsDone = false;
    let finishing = false;

    setScrollLocked(true);

    const tryFinish = () => {
      if (cancelled || finishing || !countDone || !assetsDone) return;
      finishing = true;
      holdTimer = window.setTimeout(() => {
        if (cancelled) return;
        try {
          window.sessionStorage.setItem(LOADER_STORAGE_KEY, "1");
        } catch {
          // ignore storage quota errors
        }
        setScrollLocked(false);
        setExiting(true);
        onRevealStart();
        exitTimer = window.setTimeout(() => {
          if (!cancelled) onComplete();
        }, EXIT_DURATION_MS);
      }, HOLD_AT_100_MS);
    };

    const startTime = performance.now();
    const tick = (now: number) => {
      if (cancelled) return;
      const ratio = Math.min(1, (now - startTime) / COUNT_DURATION_MS);
      setProgress(Math.round(ratio * 100));
      if (ratio < 1) {
        raf = window.requestAnimationFrame(tick);
      } else {
        countDone = true;
        tryFinish();
      }
    };
    raf = window.requestAnimationFrame(tick);

    const loadDone = () => {
      if (cancelled || assetsDone) return;
      assetsDone = true;
      window.clearTimeout(safetyTimer);
      tryFinish();
    };

    safetyTimer = window.setTimeout(loadDone, ASSET_TIMEOUT_MS);

    const fontReady = document.fonts?.ready?.catch(() => {}) ?? Promise.resolve();
    const windowReady = document.readyState === "complete"
      ? Promise.resolve()
      : new Promise<void>((resolve) => {
          window.addEventListener("load", () => resolve(), { once: true });
        });

    Promise.all([
      fontReady,
      windowReady,
      ...preloadUrls.map((url) => preloadImage(url)),
    ]).then(loadDone);

    return () => {
      cancelled = true;
      if (raf) window.cancelAnimationFrame(raf);
      window.clearTimeout(holdTimer);
      window.clearTimeout(exitTimer);
      window.clearTimeout(safetyTimer);
      setScrollLocked(false);
    };
  }, [preloadUrls, onRevealStart, onComplete]);

  return (
    <div
      className={`page-loader ${exiting ? "exiting" : ""}`}
      role="status"
      aria-live="polite"
      aria-label={`Loading portfolio ${progress} percent`}
    >
      <h2 className="type-h2 page-loader-num">{progress}</h2>
    </div>
  );
}

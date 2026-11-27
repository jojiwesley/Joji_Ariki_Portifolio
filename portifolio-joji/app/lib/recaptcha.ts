"use client";

declare global {
  interface Window {
    grecaptcha?: {
      ready: (cb: () => void) => void;
      execute: (siteKey: string, options: { action: string }) => Promise<string>;
    };
  }
}

let loadPromise: Promise<void> | null = null;

/**
 * Loads the Google reCAPTCHA v3 script once and resolves when `grecaptcha.execute` is ready.
 */
export function loadRecaptchaV3(siteKey: string): Promise<void> {
  if (!siteKey || typeof window === "undefined") {
    return Promise.reject(new Error("Missing reCAPTCHA site key"));
  }

  if (window.grecaptcha?.execute) {
    return Promise.resolve();
  }

  if (loadPromise) {
    return loadPromise;
  }

  loadPromise = new Promise<void>((resolve, reject) => {
    const onLoad = () => resolve();
    const onError = () => {
      loadPromise = null;
      reject(new Error("Failed to load Google reCAPTCHA script"));
    };

    const existing = document.querySelector<HTMLScriptElement>(
      'script[data-recaptcha-script="v3"]',
    );
    if (existing) {
      if (window.grecaptcha?.execute) {
        resolve();
        return;
      }
      existing.addEventListener("load", onLoad, { once: true });
      existing.addEventListener("error", onError, { once: true });
      return;
    }

    const script = document.createElement("script");
    script.src = `https://www.google.com/recaptcha/api.js?render=${encodeURIComponent(siteKey)}`;
    script.async = true;
    script.defer = true;
    script.dataset.recaptchaScript = "v3";
    script.addEventListener("load", onLoad, { once: true });
    script.addEventListener("error", onError, { once: true });
    document.head.appendChild(script);
  });

  return loadPromise;
}

/**
 * Executes invisible Google reCAPTCHA v3 for the given action and returns a fresh token.
 */
export async function executeRecaptchaV3(
  siteKey: string,
  action = "contact",
): Promise<string> {
  await loadRecaptchaV3(siteKey);

  return new Promise<string>((resolve, reject) => {
    const grecaptcha = window.grecaptcha;
    if (!grecaptcha?.ready || !grecaptcha?.execute) {
      reject(new Error("reCAPTCHA v3 not available"));
      return;
    }

    grecaptcha.ready(() => {
      grecaptcha
        .execute(siteKey, { action })
        .then((token) => {
          if (!token) {
            reject(new Error("Empty reCAPTCHA token"));
            return;
          }
          resolve(token);
        })
        .catch(reject);
    });
  });
}

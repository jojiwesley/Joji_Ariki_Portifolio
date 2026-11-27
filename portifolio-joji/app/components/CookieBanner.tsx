"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { useLanguage } from "../context/LanguageContext";

const COOKIE_KEY = "portfolio-cookie-consent";

type ConsentState = "accepted" | "essential" | null | "ssr";

let cachedConsent: ConsentState | undefined;
const listeners = new Set<() => void>();

function readStoredConsent(): "accepted" | "essential" | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(COOKIE_KEY);
    if (raw === "accepted" || raw === "essential") return raw;
  } catch {
    // Ignore storage access errors
  }
  return null;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot(): ConsentState {
  if (cachedConsent === undefined) {
    cachedConsent = readStoredConsent();
  }
  return cachedConsent;
}

function getServerSnapshot(): ConsentState {
  return "ssr";
}

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

function saveConsent(choice: "accepted" | "essential") {
  cachedConsent = choice;
  try {
    window.localStorage.setItem(COOKIE_KEY, choice);
  } catch {
    // Ignore storage access errors
  }
  if (typeof window !== "undefined") {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: "cookie_consent_update",
      cookie_consent: choice,
    });
  }
  listeners.forEach((listener) => listener());
}

export default function CookieBanner() {
  const { t } = useLanguage();
  const consent = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  if (consent !== null) return null;

  return (
    <aside
      role="dialog"
      aria-label={t.cookies.title}
      style={{
        position: "fixed",
        bottom: "1.25rem",
        right: "1.25rem",
        left: "auto",
        maxWidth: "400px",
        width: "calc(100vw - 2.5rem)",
        zIndex: 110,
        backgroundColor: "#0d0d0d",
        border: "1px solid var(--bg-border)",
        borderRadius: "8px",
        padding: "1.25rem 1.35rem",
        boxShadow: "0 16px 40px rgba(0, 0, 0, 0.72)",
        display: "flex",
        flexDirection: "column",
        gap: "0.9rem",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
        <span
          aria-hidden="true"
          style={{
            width: "8px",
            height: "8px",
            borderRadius: "50%",
            backgroundColor: "var(--accent)",
            flexShrink: 0,
          }}
        />
        <p
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "0.85rem",
            fontWeight: 700,
            color: "var(--text)",
            letterSpacing: "0.02em",
            textTransform: "uppercase",
          }}
        >
          {t.cookies.title}
        </p>
      </div>

      <p
        style={{
          fontFamily: "var(--font-body)",
          fontSize: "0.83rem",
          color: "var(--text-muted)",
          lineHeight: 1.55,
        }}
      >
        {t.cookies.description}{" "}
        <Link
          href="/privacy"
          style={{
            color: "var(--accent)",
            textDecoration: "underline",
            textUnderlineOffset: "3px",
          }}
        >
          {t.cookies.policyLink}
        </Link>
        .
      </p>

      <div
        style={{
          display: "flex",
          gap: "0.65rem",
          flexWrap: "wrap",
          marginTop: "0.15rem",
        }}
      >
        <button
          type="button"
          onClick={() => saveConsent("accepted")}
          style={{
            flex: 1,
            minWidth: "130px",
            fontFamily: "var(--font-body)",
            fontSize: "0.8rem",
            fontWeight: 600,
            color: "var(--bg)",
            backgroundColor: "var(--accent)",
            border: "none",
            borderRadius: "4px",
            padding: "0.6rem 0.9rem",
            cursor: "pointer",
            transition: "background-color 0.2s",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = "var(--accent-light)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = "var(--accent)";
          }}
        >
          {t.cookies.acceptAll}
        </button>

        <button
          type="button"
          onClick={() => saveConsent("essential")}
          style={{
            flex: 1,
            minWidth: "130px",
            fontFamily: "var(--font-body)",
            fontSize: "0.8rem",
            fontWeight: 600,
            color: "var(--text-muted)",
            backgroundColor: "transparent",
            border: "1px solid var(--bg-border)",
            borderRadius: "4px",
            padding: "0.6rem 0.9rem",
            cursor: "pointer",
            transition: "border-color 0.2s, color 0.2s",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = "var(--text-dim)";
            e.currentTarget.style.color = "var(--text)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = "var(--bg-border)";
            e.currentTarget.style.color = "var(--text-muted)";
          }}
        >
          {t.cookies.essentialOnly}
        </button>
      </div>
    </aside>
  );
}

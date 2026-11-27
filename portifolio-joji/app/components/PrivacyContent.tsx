"use client";

import Link from "next/link";
import { useLanguage } from "../context/LanguageContext";

export default function PrivacyContent() {
  const { t } = useLanguage();

  return (
    <main
      style={{
        minHeight: "100vh",
        backgroundColor: "var(--bg)",
        color: "var(--text)",
        padding: "8.5rem clamp(1.5rem, 5vw, 4rem) 5rem",
      }}
    >
      <div style={{ maxWidth: "820px", margin: "0 auto" }}>
        <Link
          href="/"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.45rem",
            fontFamily: "var(--font-body)",
            fontSize: "0.85rem",
            color: "var(--text-muted)",
            marginBottom: "2.5rem",
            transition: "color 0.2s",
          }}
        >
          ← {t.privacy.backHome}
        </Link>

        <p
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "0.75rem",
            fontWeight: 600,
            color: "var(--accent)",
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            marginBottom: "1rem",
          }}
        >
          {t.privacy.eyebrow}
        </p>

        <h1
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(2rem, 5vw, 3.5rem)",
            fontWeight: 700,
            lineHeight: 1.05,
            letterSpacing: "-0.02em",
            color: "var(--text)",
            textTransform: "uppercase",
            marginBottom: "0.75rem",
          }}
        >
          {t.privacy.title}
        </h1>

        <p
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "0.82rem",
            color: "var(--text-dim)",
            marginBottom: "2.5rem",
          }}
        >
          {t.privacy.lastUpdated}
        </p>

        <p
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "1rem",
            color: "var(--text-muted)",
            lineHeight: 1.8,
            marginBottom: "3rem",
          }}
        >
          {t.privacy.intro}
        </p>

        <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
          {t.privacy.sections.map((section, idx) => (
            <section
              key={idx}
              style={{
                backgroundColor: "var(--bg-card)",
                border: "1px solid var(--bg-border)",
                borderRadius: "6px",
                padding: "1.75rem",
              }}
            >
              <h2
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "1.05rem",
                  fontWeight: 700,
                  color: "var(--text)",
                  marginBottom: "0.75rem",
                  letterSpacing: "-0.01em",
                }}
              >
                {section.title}
              </h2>
              <p
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "0.95rem",
                  color: "var(--text-muted)",
                  lineHeight: 1.75,
                }}
              >
                {section.body}
              </p>
            </section>
          ))}
        </div>

        <div
          style={{
            marginTop: "3rem",
            paddingTop: "2rem",
            borderTop: "1px solid var(--bg-border)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "1rem",
            fontFamily: "var(--font-body)",
            fontSize: "0.85rem",
            color: "var(--text-dim)",
          }}
        >
          <span>{t.contact.copyright}</span>
          <a
            href="mailto:joji.contato@hotmail.com"
            style={{ color: "var(--accent)", fontWeight: 600 }}
          >
            joji.contato@hotmail.com
          </a>
        </div>
      </div>
    </main>
  );
}

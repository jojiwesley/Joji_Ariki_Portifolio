"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { useLanguage } from "../context/LanguageContext";

interface HiringModalProps {
  open: boolean;
  onClose: () => void;
}

const EMAIL = "joji.contato@hotmail.com";

export default function HiringModal({ open, onClose }: HiringModalProps) {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  if (!open || typeof document === "undefined") return null;

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored if clipboard permissions are blocked
    }
  }

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="hiring-modal-title"
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 200,
        backgroundColor: "rgba(5, 8, 17, 0.85)",
        backdropFilter: "blur(8px)",
        WebkitBackdropFilter: "blur(8px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "1.25rem",
      }}
    >
      <div
        className="hiring-modal-card"
        onClick={(e) => e.stopPropagation()}
        style={{
          width: "100%",
          maxWidth: "560px",
          maxHeight: "90vh",
          overflowY: "auto",
          backgroundColor: "var(--bg-card)",
          border: "1px solid var(--bg-border)",
          borderRadius: "8px",
          padding: "2rem",
          boxShadow: "0 24px 64px rgba(0, 0, 0, 0.75)",
          display: "flex",
          flexDirection: "column",
          gap: "1.5rem",
        }}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            gap: "1rem",
          }}
        >
          <div style={{ display: "flex", alignItems: "flex-start", gap: "0.9rem" }}>
            <div
              style={{
                width: "44px",
                height: "44px",
                borderRadius: "8px",
                backgroundColor: "rgba(59, 130, 246, 0.1)",
                border: "1px solid var(--bg-border)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <Image
                src="/images/logo-joji.png"
                alt="Joji Ariki"
                width={203}
                height={330}
                style={{ height: "26px", width: "auto", objectFit: "contain" }}
              />
            </div>

            <div>
              <p
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "0.72rem",
                  fontWeight: 600,
                  color: "var(--accent)",
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  marginBottom: "0.45rem",
                }}
              >
                {t.hiringModal.eyebrow}
              </p>
              <h2
                id="hiring-modal-title"
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(1.6rem, 3vw, 2rem)",
                  fontWeight: 700,
                  lineHeight: 1.05,
                  letterSpacing: "-0.02em",
                  color: "var(--text)",
                  textTransform: "uppercase",
                  marginBottom: "0.4rem",
                }}
              >
                {t.hiringModal.title}
              </h2>
              <p
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "0.9rem",
                  color: "var(--text-muted)",
                }}
              >
                {t.hiringModal.subtitle}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t.hiringModal.closeLabel}
            style={{
              width: "36px",
              height: "36px",
              borderRadius: "4px",
              border: "1px solid var(--bg-border)",
              backgroundColor: "transparent",
              color: "var(--text-muted)",
              fontSize: "1.25rem",
              lineHeight: 1,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
              transition: "border-color 0.2s, color 0.2s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "var(--accent)";
              e.currentTarget.style.color = "var(--accent)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "var(--bg-border)";
              e.currentTarget.style.color = "var(--text-muted)";
            }}
          >
            ×
          </button>
        </div>

        {/* Summary grid */}
        <div
          className="hiring-summary-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
            gap: "0.75rem",
          }}
        >
          {[
            {
              label: t.hiringModal.experienceLabel,
              value: t.hiringModal.experienceValue,
            },
            {
              label: t.hiringModal.languagesLabel,
              value: t.hiringModal.languagesValue,
            },
            {
              label: t.hiringModal.modelLabel,
              value: t.hiringModal.modelValue,
            },
            {
              label: t.hiringModal.educationLabel,
              value: t.hiringModal.educationValue,
            },
          ].map((item) => (
            <div
              key={item.label}
              style={{
                padding: "0.85rem 1rem",
                backgroundColor: "var(--bg-card)",
                border: "1px solid var(--bg-border)",
                borderRadius: "6px",
              }}
            >
              <p
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "0.68rem",
                  fontWeight: 600,
                  color: "var(--text-dim)",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  marginBottom: "0.3rem",
                }}
              >
                {item.label}
              </p>
              <p
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "0.86rem",
                  fontWeight: 500,
                  color: "var(--text)",
                  lineHeight: 1.4,
                }}
              >
                {item.value}
              </p>
            </div>
          ))}
        </div>

        {/* Direct contact links */}
        <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "0.7rem",
              fontWeight: 600,
              color: "var(--text-dim)",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
            }}
          >
            {t.hiringModal.contactLabel}
          </p>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "0.75rem",
              padding: "0.75rem 1rem",
              backgroundColor: "var(--bg-card)",
              border: "1px solid var(--bg-border)",
              borderRadius: "6px",
              flexWrap: "wrap",
            }}
          >
            <a
              href={`mailto:${EMAIL}`}
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "0.9rem",
                color: "var(--text)",
                wordBreak: "break-all",
              }}
            >
              {EMAIL}
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "0.75rem",
                fontWeight: 600,
                color: copied ? "var(--bg)" : "var(--accent)",
                backgroundColor: copied ? "var(--accent)" : "transparent",
                border: "1px solid var(--accent)",
                borderRadius: "4px",
                padding: "0.3rem 0.65rem",
                cursor: "pointer",
                transition: "background-color 0.2s, color 0.2s",
              }}
            >
              {copied ? t.hiringModal.copiedEmail : t.hiringModal.copyEmail}
            </button>
          </div>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "0.6rem",
            }}
          >
            {[
              { label: "WhatsApp · +55 16 98834-7995", href: "https://wa.me/5516988347995" },
              { label: "LinkedIn", href: "https://www.linkedin.com/in/joji-ariki" },
              { label: "GitHub", href: "https://github.com/jojiwesley" },
            ].map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "0.82rem",
                  color: "var(--text-muted)",
                  padding: "0.5rem 0.85rem",
                  borderRadius: "4px",
                  border: "1px solid var(--bg-border)",
                  backgroundColor: "var(--bg-card)",
                  transition: "border-color 0.2s, color 0.2s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "var(--accent)";
                  e.currentTarget.style.color = "var(--accent)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "var(--bg-border)";
                  e.currentTarget.style.color = "var(--text-muted)";
                }}
              >
                {link.label} ↗
              </a>
            ))}
          </div>
        </div>

        {/* Resume box */}
        <div
          style={{
            padding: "1.15rem",
            background:
              "linear-gradient(135deg, rgba(29, 78, 216, 0.20) 0%, rgba(59, 130, 246, 0.08) 100%)",
            border: "1px solid rgba(59, 130, 246, 0.38)",
            borderRadius: "6px",
            display: "flex",
            flexDirection: "column",
            gap: "0.9rem",
          }}
        >
          <div>
            <p
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "0.95rem",
                fontWeight: 700,
                color: "var(--text)",
                textTransform: "uppercase",
                marginBottom: "0.25rem",
              }}
            >
              {t.hiringModal.resumeTitle}
            </p>
            <p
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "0.82rem",
                color: "var(--text-muted)",
              }}
            >
              {t.hiringModal.resumeSubtitle}
            </p>
          </div>

          <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="accent-gradient-btn"
              style={{
                flex: 1,
                minWidth: "160px",
                textAlign: "center",
                fontFamily: "var(--font-body)",
                fontSize: "0.86rem",
                fontWeight: 600,
                padding: "0.7rem 1.1rem",
                borderRadius: "4px",
              }}
            >
              {t.hiringModal.viewResume}
            </a>

            <a
              href="/resume.pdf"
              download="Joji-Ariki-Resume.pdf"
              style={{
                flex: 1,
                minWidth: "160px",
                textAlign: "center",
                fontFamily: "var(--font-body)",
                fontSize: "0.86rem",
                fontWeight: 600,
                color: "var(--text)",
                backgroundColor: "transparent",
                border: "1px solid var(--bg-border)",
                padding: "0.7rem 1.1rem",
                borderRadius: "4px",
                transition: "border-color 0.2s, color 0.2s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "var(--accent)";
                e.currentTarget.style.color = "var(--accent)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "var(--bg-border)";
                e.currentTarget.style.color = "var(--text)";
              }}
            >
              {t.hiringModal.downloadResume}
            </a>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 480px) {
          .hiring-modal-card {
            padding: 1.25rem !important;
          }
          .hiring-summary-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>,
    document.body,
  );
}

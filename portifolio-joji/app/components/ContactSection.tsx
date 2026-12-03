"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLanguage } from "../context/LanguageContext";
import { executeRecaptchaV3, loadRecaptchaV3 } from "../lib/recaptcha";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const recaptchaSiteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY || "";

const socials = [
  {
    label: "GitHub",
    href: "https://github.com/jojiwesley",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.009-.868-.013-1.703-2.782.604-3.369-1.342-3.369-1.342-.454-1.155-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0 1 12 6.836a9.59 9.59 0 0 1 2.504.337c1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.202 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/joji-ariki",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    label: "WhatsApp",
    href: "https://wa.me/5516988347995",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
      </svg>
    ),
  },
];

export default function ContactSection() {
  const { t } = useLanguage();
  const router = useRouter();
  const containerRef = useRef<HTMLElement>(null);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errorCode, setErrorCode] = useState<
    "EMAIL_NOT_CONFIGURED" | "RECAPTCHA" | "GENERIC"
  >("GENERIC");
  const [consent, setConsent] = useState(false);

  useEffect(() => {
    if (!recaptchaSiteKey) return;
    loadRecaptchaV3(recaptchaSiteKey).catch(() => {});
  }, []);

  useGSAP(
    () => {
      gsap.from(".cs-left > *", {
        opacity: 0,
        y: 40,
        stagger: 0.1,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: { trigger: containerRef.current, start: "top 75%" },
      });
      gsap.from(".cs-right", {
        opacity: 0,
        y: 40,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: { trigger: containerRef.current, start: "top 75%" },
      });
    },
    { scope: containerRef },
  );

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;

    setStatus("sending");
    setErrorCode("GENERIC");

    let recaptchaToken = "";
    if (recaptchaSiteKey) {
      try {
        recaptchaToken = await executeRecaptchaV3(recaptchaSiteKey, "contact");
      } catch {
        setErrorCode("RECAPTCHA");
        setStatus("error");
        return;
      }
    }

    const formData = new FormData(form);
    const payload = {
      name: String(formData.get("name") || ""),
      email: String(formData.get("email") || ""),
      subject: String(formData.get("subject") || ""),
      message: String(formData.get("message") || ""),
      website: String(formData.get("website") || ""),
      consent,
      recaptchaToken,
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        let code: string | undefined;
        try {
          const data = (await response.json()) as { error?: string };
          code = data.error;
        } catch {
          code = undefined;
        }
        if (code === "EMAIL_NOT_CONFIGURED") {
          setErrorCode("EMAIL_NOT_CONFIGURED");
        } else if (code === "RECAPTCHA_REQUIRED" || code === "RECAPTCHA_FAILED") {
          setErrorCode("RECAPTCHA");
        } else {
          setErrorCode("GENERIC");
        }
        setStatus("error");
        return;
      }

      form.reset();
      setConsent(false);
      setStatus("sent");
      router.push("/projects?from=contact");
    } catch {
      setErrorCode("GENERIC");
      setStatus("error");
    }
  }

  return (
    <section
      id="contact"
      ref={containerRef}
      style={{
        width: "100%",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "var(--bg)",
        padding: "8rem clamp(1.5rem, 5vw, 4rem) 4rem",
      }}
    >
      <div
        style={{
          width: "100%",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "8rem",
          alignItems: "start",
          margin: "auto 0",
          paddingBottom: "4rem",
        }}
        className="cs-grid"
      >
        {/* ── Left: text + direct contact + socials ── */}
        <div className="cs-left" style={{ display: "flex", flexDirection: "column", gap: "0" }}>
          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "0.75rem",
              fontWeight: 600,
              color: "var(--accent)",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              marginBottom: "1.5rem",
            }}
          >
            {t.contact.eyebrow}
          </p>

          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(2.5rem, 6vw, 5.5rem)",
              fontWeight: 700,
              lineHeight: 0.95,
              letterSpacing: "-0.03em",
              color: "var(--text)",
              textTransform: "uppercase",
              marginBottom: "2rem",
            }}
          >
            {t.contact.headingLine1}
            <br />
            <span
              className="accent-gradient-text"
              style={{
                fontFamily: "var(--font-italic)",
                fontStyle: "italic",
                fontSize: "1em",
                paddingRight: "0.08em",
                letterSpacing: 0,
              }}
            >
              {t.contact.headingItalic}
            </span>
          </h2>

          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "clamp(0.95rem, 1.4vw, 1.05rem)",
              color: "var(--text-muted)",
              lineHeight: 1.75,
              maxWidth: "420px",
              marginBottom: "2.5rem",
            }}
          >
            {t.contact.description}
          </p>

          {/* Direct contact details */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              gap: "0.85rem",
              marginBottom: "2.5rem",
            }}
          >
            <a
              href="mailto:joji.contato@hotmail.com"
              style={directInfoStyle}
              onMouseEnter={(e) =>
                ((e.currentTarget as HTMLElement).style.color = "var(--accent)")
              }
              onMouseLeave={(e) =>
                ((e.currentTarget as HTMLElement).style.color = "var(--text-muted)")
              }
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect width="20" height="16" x="2" y="4" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
              joji.contato@hotmail.com
            </a>

            <a
              href="tel:+5516988347995"
              style={directInfoStyle}
              onMouseEnter={(e) =>
                ((e.currentTarget as HTMLElement).style.color = "var(--accent)")
              }
              onMouseLeave={(e) =>
                ((e.currentTarget as HTMLElement).style.color = "var(--text-muted)")
              }
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              +55 16 98834-7995
            </a>

            <span style={directInfoStyle}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              {t.contact.location}
            </span>
          </div>

          {/* Social icons */}
          <div style={{ display: "flex", gap: "1rem" }}>
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                title={s.label}
                style={{
                  width: "44px",
                  height: "44px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  border: "1px solid var(--bg-border)",
                  borderRadius: "4px",
                  color: "var(--text-dim)",
                  transition: "color 0.2s, border-color 0.2s, background-color 0.2s",
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.color = "var(--bg)";
                  el.style.backgroundColor = "var(--accent)";
                  el.style.borderColor = "var(--accent)";
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.color = "var(--text-dim)";
                  el.style.backgroundColor = "transparent";
                  el.style.borderColor = "var(--bg-border)";
                }}
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        {/* ── Right: form ── */}
        <div className="cs-right">
          {status === "sent" ? (
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
                gap: "1rem",
                padding: "3rem",
                border: "1px solid var(--bg-border)",
                backgroundColor: "var(--bg-card)",
                borderRadius: "4px",
              }}
            >
              <span style={{ fontSize: "2rem", color: "var(--accent)" }}>✓</span>
              <p
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "1.5rem",
                  fontWeight: 700,
                  color: "var(--text)",
                  textTransform: "uppercase",
                  letterSpacing: "-0.01em",
                }}
              >
                {t.contact.sentTitle}
              </p>
              <p
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "0.95rem",
                  color: "var(--text-muted)",
                  lineHeight: 1.6,
                }}
              >
                {t.contact.sentSubtitle}
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", marginTop: "0.5rem" }}>
                <Link
                  href="/projects?from=contact"
                  className="accent-gradient-btn"
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "0.82rem",
                    fontWeight: 600,
                    borderRadius: "4px",
                    padding: "0.6rem 1.2rem",
                  }}
                >
                  {t.projectsPage.headingPrefix}
                  {t.projectsPage.headingItalic} →
                </Link>
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "0.82rem",
                    fontWeight: 600,
                    color: "var(--text)",
                    backgroundColor: "transparent",
                    border: "1px solid var(--bg-border)",
                    borderRadius: "4px",
                    padding: "0.6rem 1.2rem",
                    cursor: "pointer",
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
                  {t.contact.sentAnother}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
              {/* Honeypot field for bots */}
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                style={{ display: "none" }}
              />

              {/* Name + Email row */}
              <div className="cs-form-row" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                <label style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                  <span style={labelStyle}>{t.contact.form.nameLabel}</span>
                  <input
                    type="text"
                    name="name"
                    required
                    maxLength={120}
                    placeholder={t.contact.form.namePlaceholder}
                    style={inputStyle}
                    onFocus={(e) => (e.currentTarget.style.borderColor = "var(--accent)")}
                    onBlur={(e) => (e.currentTarget.style.borderColor = "var(--bg-border)")}
                  />
                </label>
                <label style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                  <span style={labelStyle}>{t.contact.form.emailLabel}</span>
                  <input
                    type="email"
                    name="email"
                    required
                    maxLength={160}
                    placeholder={t.contact.form.emailPlaceholder}
                    style={inputStyle}
                    onFocus={(e) => (e.currentTarget.style.borderColor = "var(--accent)")}
                    onBlur={(e) => (e.currentTarget.style.borderColor = "var(--bg-border)")}
                  />
                </label>
              </div>

              <label style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                <span style={labelStyle}>{t.contact.form.subjectLabel}</span>
                <input
                  type="text"
                  name="subject"
                  required
                  maxLength={200}
                  placeholder={t.contact.form.subjectPlaceholder}
                  style={inputStyle}
                  onFocus={(e) => (e.currentTarget.style.borderColor = "var(--accent)")}
                  onBlur={(e) => (e.currentTarget.style.borderColor = "var(--bg-border)")}
                />
              </label>

              <label style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                <span style={labelStyle}>{t.contact.form.messageLabel}</span>
                <textarea
                  name="message"
                  required
                  maxLength={5000}
                  rows={6}
                  placeholder={t.contact.form.messagePlaceholder}
                  style={{ ...inputStyle, resize: "vertical", lineHeight: 1.6 }}
                  onFocus={(e) => (e.currentTarget.style.borderColor = "var(--accent)")}
                  onBlur={(e) => (e.currentTarget.style.borderColor = "var(--bg-border)")}
                />
              </label>

              {/* Privacy policy opt-in checkbox */}
              <label
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "0.65rem",
                  cursor: "pointer",
                  fontFamily: "var(--font-body)",
                  fontSize: "0.82rem",
                  color: "var(--text-muted)",
                  lineHeight: 1.5,
                }}
              >
                <input
                  type="checkbox"
                  name="consent"
                  required
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  style={{
                    marginTop: "0.2rem",
                    width: "16px",
                    height: "16px",
                    accentColor: "var(--accent)",
                    flexShrink: 0,
                    cursor: "pointer",
                  }}
                />
                <span>
                  {t.contact.consentPrefix}
                  <Link
                    href="/privacy"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      color: "var(--accent)",
                      textDecoration: "underline",
                      textUnderlineOffset: "3px",
                    }}
                  >
                    {t.contact.privacyLink}
                  </Link>
                  {t.contact.consentSuffix}
                </span>
              </label>

              {status === "error" && (
                <div
                  role="alert"
                  style={{
                    padding: "0.85rem 1rem",
                    borderRadius: "4px",
                    border: "1px solid rgba(255, 107, 107, 0.35)",
                    backgroundColor: "rgba(255, 107, 107, 0.08)",
                    fontFamily: "var(--font-body)",
                    fontSize: "0.85rem",
                    color: "#ffb4b4",
                    lineHeight: 1.5,
                  }}
                >
                  <strong style={{ display: "block", marginBottom: "0.2rem", color: "#ffd5d5" }}>
                    {t.contact.errorTitle}
                  </strong>
                  <span>
                    {errorCode === "EMAIL_NOT_CONFIGURED"
                      ? t.contact.errorNotConfigured
                      : errorCode === "RECAPTCHA"
                        ? t.contact.errorRecaptcha
                        : t.contact.errorGeneric}
                  </span>
                </div>
              )}

              <button
                type="submit"
                disabled={status === "sending"}
                className={status === "sending" ? undefined : "accent-gradient-btn"}
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "0.9rem",
                  fontWeight: 600,
                  color: "#ffffff",
                  backgroundColor: status === "sending" ? "var(--accent-dim)" : undefined,
                  padding: "0.9rem 2rem",
                  borderRadius: "4px",
                  border: "none",
                  letterSpacing: "0.03em",
                  cursor: status === "sending" ? "not-allowed" : "pointer",
                  alignSelf: "flex-start",
                  transition: "background-color 0.2s, transform 0.2s, filter 0.2s",
                }}
                onMouseEnter={(e) => {
                  if (status !== "sending")
                    (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                }}
              >
                {status === "sending" ? t.contact.form.submitSending : t.contact.form.submitIdle}
              </button>

              {recaptchaSiteKey && (
                <p
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "0.72rem",
                    color: "var(--text-dim)",
                    lineHeight: 1.5,
                  }}
                >
                  {t.contact.recaptchaNoticePrefix}
                  <a
                    href="https://policies.google.com/privacy"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ textDecoration: "underline", textUnderlineOffset: "2px" }}
                  >
                    {t.contact.recaptchaPrivacy}
                  </a>
                  {t.contact.recaptchaAnd}
                  <a
                    href="https://policies.google.com/terms"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ textDecoration: "underline", textUnderlineOffset: "2px" }}
                  >
                    {t.contact.recaptchaTerms}
                  </a>
                  {t.contact.recaptchaNoticeSuffix}
                </p>
              )}
            </form>
          )}
        </div>
      </div>

      <footer
        style={{
          width: "100%",
          paddingTop: "2rem",
          borderTop: "1px solid var(--bg-border)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "1rem",
        }}
      >
        <span
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.65rem",
            fontFamily: "var(--font-body)",
            fontSize: "0.8rem",
            color: "var(--text-dim)",
            letterSpacing: "0.05em",
          }}
        >
          <Image
            src="/images/logo-joji.png"
            alt="Joji Ariki"
            width={203}
            height={330}
            style={{ height: "18px", width: "auto", opacity: 0.85, objectFit: "contain" }}
          />
          <span>{t.contact.copyright}</span>
        </span>

        <div style={{ display: "flex", alignItems: "center", gap: "1.5rem", flexWrap: "wrap" }}>
          <Link
            href="/privacy"
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "0.8rem",
              color: "var(--text-dim)",
              letterSpacing: "0.05em",
              transition: "color 0.2s",
            }}
            onMouseEnter={(e) =>
              ((e.currentTarget as HTMLElement).style.color = "var(--accent)")
            }
            onMouseLeave={(e) =>
              ((e.currentTarget as HTMLElement).style.color = "var(--text-dim)")
            }
          >
            {t.contact.privacyLink}
          </Link>

          <a
            href="#home"
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "0.8rem",
              color: "var(--text-dim)",
              letterSpacing: "0.05em",
              transition: "color 0.2s",
            }}
            onMouseEnter={(e) =>
              ((e.currentTarget as HTMLElement).style.color = "var(--accent)")
            }
            onMouseLeave={(e) =>
              ((e.currentTarget as HTMLElement).style.color = "var(--text-dim)")
            }
          >
            {t.contact.backToTop}
          </a>
        </div>
      </footer>

      <style>{`
        .cs-grid { }
        @media (max-width: 860px) {
          .cs-grid {
            grid-template-columns: 1fr !important;
            gap: 4rem !important;
          }
        }
        @media (max-width: 640px) {
          .cs-form-row {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}

const directInfoStyle: React.CSSProperties = {
  fontFamily: "var(--font-body)",
  fontSize: "clamp(0.95rem, 1.2vw, 1rem)",
  color: "var(--text-muted)",
  letterSpacing: "0.02em",
  display: "inline-flex",
  alignItems: "center",
  gap: "0.65rem",
  transition: "color 0.2s",
};

const labelStyle: React.CSSProperties = {
  fontFamily: "var(--font-body)",
  fontSize: "0.75rem",
  fontWeight: 600,
  color: "var(--text-dim)",
  letterSpacing: "0.1em",
  textTransform: "uppercase",
};

const inputStyle: React.CSSProperties = {
  fontFamily: "var(--font-body)",
  fontSize: "0.95rem",
  color: "var(--text)",
  backgroundColor: "var(--bg-card)",
  border: "1px solid var(--bg-border)",
  borderRadius: "4px",
  padding: "0.75rem 1rem",
  outline: "none",
  transition: "border-color 0.2s",
  width: "100%",
};

"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useLanguage } from "../context/LanguageContext";

const WHATSAPP_NUMBER = "5516988347995";

export default function WhatsAppWidget() {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    const timer = window.setTimeout(() => inputRef.current?.focus(), 60);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.clearTimeout(timer);
    };
  }, [open]);

  function sendToWhatsApp(rawText: string) {
    const text = rawText.trim();
    if (!text) return;
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank", "noopener,noreferrer");
    setMessage("");
    setOpen(false);
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    sendToWhatsApp(message);
  }

  function handleTextareaKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendToWhatsApp(message);
    }
  }

  return (
    <div className="wa-widget-root">
      {open && (
        <section
          role="dialog"
          aria-label="WhatsApp"
          className="wa-chat-box"
        >
          {/* Header */}
          <div className="wa-chat-header">
            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
              <div className="wa-avatar">
                <Image
                  src="/images/logo-joji.png"
                  alt="Joji Ariki"
                  width={203}
                  height={330}
                  style={{ height: "22px", width: "auto", objectFit: "contain" }}
                />
                <span className="wa-online-dot" aria-hidden="true" />
              </div>
              <div>
                <p
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "0.95rem",
                    fontWeight: 700,
                    color: "#ffffff",
                    letterSpacing: "0.02em",
                    lineHeight: 1.15,
                  }}
                >
                  Joji Ariki
                </p>
                <p
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "0.72rem",
                    color: "#86efac",
                    lineHeight: 1.2,
                  }}
                >
                  {t.whatsapp.onlineStatus}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label={t.whatsapp.closeChat}
              className="wa-close-btn"
            >
              ✕
            </button>
          </div>

          {/* Chat body */}
          <div className="wa-chat-body">
            <div className="wa-bubble">{t.whatsapp.greeting}</div>

            <div className="wa-quick-list">
              {t.whatsapp.quickReplies.map((reply) => (
                <button
                  key={reply}
                  type="button"
                  onClick={() => {
                    setMessage(reply);
                    inputRef.current?.focus();
                  }}
                  className="wa-quick-chip"
                >
                  {reply}
                </button>
              ))}
            </div>
          </div>

          {/* Composer */}
          <form onSubmit={handleSubmit} className="wa-chat-form">
            <textarea
              ref={inputRef}
              rows={2}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={handleTextareaKeyDown}
              placeholder={t.whatsapp.placeholder}
              aria-label={t.whatsapp.placeholder}
              className="wa-textarea"
            />
            <button
              type="submit"
              disabled={!message.trim()}
              className="wa-send-btn"
            >
              <span>{t.whatsapp.sendLabel}</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M2.01 21 23 12 2.01 3 2 10l15 2-15 2z" />
              </svg>
            </button>
          </form>
        </section>
      )}

      {/* Floating trigger button */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={open ? t.whatsapp.closeChat : t.whatsapp.openChat}
        aria-expanded={open}
        className={`wa-fab ${open ? "is-open" : ""}`}
      >
        {open ? (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" aria-hidden="true">
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        ) : (
          <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
          </svg>
        )}
      </button>

      <style>{`
        .wa-widget-root {
          position: fixed;
          right: 1.35rem;
          bottom: 1.35rem;
          z-index: 108;
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 0.85rem;
        }
        .wa-chat-box {
          width: min(350px, calc(100vw - 2rem));
          background-color: var(--bg-card);
          border: 1px solid var(--bg-border);
          border-radius: 14px;
          overflow: hidden;
          box-shadow: 0 24px 60px rgba(0, 0, 0, 0.65), 0 0 28px rgba(37, 211, 102, 0.12);
          animation: waPopIn 0.2s cubic-bezier(0.22, 1, 0.36, 1);
        }
        @keyframes waPopIn {
          from {
            opacity: 0;
            transform: translateY(10px) scale(0.96);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        .wa-chat-header {
          padding: 0.95rem 1.1rem;
          background: linear-gradient(135deg, #0b2419 0%, #0b1120 75%);
          border-bottom: 1px solid var(--bg-border);
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.75rem;
        }
        .wa-avatar {
          position: relative;
          width: 38px;
          height: 38px;
          border-radius: 50%;
          background-color: var(--bg);
          border: 1px solid rgba(37, 211, 102, 0.45);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .wa-online-dot {
          position: absolute;
          right: 0;
          bottom: 0;
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background-color: #22c55e;
          border: 2px solid #0b1120;
        }
        .wa-close-btn {
          width: 30px;
          height: 30px;
          border-radius: 6px;
          border: 1px solid rgba(255, 255, 255, 0.1);
          background: rgba(5, 8, 17, 0.5);
          color: var(--text-muted);
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-size: 0.9rem;
          transition: color 0.2s, border-color 0.2s;
        }
        .wa-close-btn:hover {
          color: var(--text);
          border-color: rgba(255, 255, 255, 0.28);
        }
        .wa-chat-body {
          padding: 1rem 1.1rem 0.75rem;
          background: radial-gradient(circle at top right, rgba(37, 211, 102, 0.06), transparent 65%);
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }
        .wa-bubble {
          background-color: #111b30;
          border: 1px solid rgba(59, 130, 246, 0.22);
          border-radius: 2px 12px 12px 12px;
          padding: 0.8rem 0.95rem;
          font-family: var(--font-body);
          font-size: 0.86rem;
          color: var(--text);
          line-height: 1.55;
        }
        .wa-quick-list {
          display: flex;
          flex-wrap: wrap;
          gap: 0.4rem;
        }
        .wa-quick-chip {
          font-family: var(--font-body);
          font-size: 0.73rem;
          font-weight: 500;
          color: #93c5fd;
          background-color: rgba(37, 99, 235, 0.14);
          border: 1px solid rgba(59, 130, 246, 0.35);
          border-radius: 999px;
          padding: 0.28rem 0.68rem;
          cursor: pointer;
          transition: background-color 0.2s, border-color 0.2s, color 0.2s;
        }
        .wa-quick-chip:hover {
          background-color: rgba(37, 99, 235, 0.28);
          border-color: #60a5fa;
          color: #ffffff;
        }
        .wa-chat-form {
          padding: 0.75rem 1.1rem 1.05rem;
          display: flex;
          flex-direction: column;
          gap: 0.65rem;
        }
        .wa-textarea {
          width: 100%;
          resize: none;
          border-radius: 8px;
          border: 1px solid var(--bg-border);
          background-color: var(--bg);
          color: var(--text);
          padding: 0.68rem 0.85rem;
          font-family: var(--font-body);
          font-size: 0.86rem;
          line-height: 1.45;
          outline: none;
          transition: border-color 0.2s;
        }
        .wa-textarea:focus {
          border-color: #25D366;
        }
        .wa-send-btn {
          width: 100%;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          padding: 0.65rem 1rem;
          border-radius: 8px;
          border: none;
          background: linear-gradient(135deg, #25D366 0%, #16a34a 100%);
          color: #ffffff;
          font-family: var(--font-body);
          font-size: 0.84rem;
          font-weight: 600;
          cursor: pointer;
          transition: filter 0.2s, opacity 0.2s, transform 0.2s;
        }
        .wa-send-btn:hover:not(:disabled) {
          filter: brightness(1.08);
          transform: translateY(-1px);
        }
        .wa-send-btn:disabled {
          opacity: 0.45;
          cursor: not-allowed;
        }
        .wa-fab {
          width: 56px;
          height: 56px;
          border-radius: 50%;
          border: 1px solid rgba(255, 255, 255, 0.2);
          background: linear-gradient(135deg, #25D366 0%, #128C7E 100%);
          color: #ffffff;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          box-shadow: 0 10px 28px rgba(37, 211, 102, 0.38), 0 4px 12px rgba(0, 0, 0, 0.45);
          transition: transform 0.22s ease, box-shadow 0.22s ease, background 0.22s ease;
        }
        .wa-fab:hover {
          transform: translateY(-3px) scale(1.05);
          box-shadow: 0 14px 34px rgba(37, 211, 102, 0.5), 0 6px 16px rgba(0, 0, 0, 0.5);
        }
        .wa-fab.is-open {
          background: var(--bg-card);
          border-color: var(--bg-border);
          box-shadow: 0 10px 28px rgba(0, 0, 0, 0.55);
        }
      `}</style>
    </div>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useLanguage } from "../context/LanguageContext";
import LanguageSwitcher from "./LanguageSwitcher";
import { SHOW_PROJECTS } from "../config/features";

gsap.registerPlugin(useGSAP);

export default function Navbar() {
  const { t } = useLanguage();
  const pathname = usePathname();
  const navRef = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { label: t.nav.home, href: "/#home" },
    { label: t.nav.about, href: "/#about" },
    ...(SHOW_PROJECTS ? [{ label: t.nav.projects, href: "/#projects" }] : []),
    { label: t.nav.skills, href: "/#skills" },
    { label: t.nav.contact, href: "/#contact" },
  ];

  function handleNavClick(
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) {
    setMenuOpen(false);

    if (pathname === "/" && href.startsWith("/#")) {
      e.preventDefault();
      const id = href.slice(2);
      if (id === "home") {
        window.scrollTo({ top: 0, behavior: "smooth" });
        window.history.replaceState(null, "", "#home");
        return;
      }

      const el = document.getElementById(id);
      if (el) {
        if (id === "about") {
          const aboutScroll = document.querySelector<HTMLElement>(
            '[data-about-scroll="true"]',
          );
          if (aboutScroll) {
            aboutScroll.scrollTop = 0;
          }
        }
        const anchorEl = el.parentElement?.classList.contains("pin-spacer")
          ? el.parentElement
          : el;
        const top = anchorEl.getBoundingClientRect().top + window.scrollY;
        window.scrollTo({ top, behavior: "smooth" });
        window.history.replaceState(null, "", `#${id}`);
      }
    }
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    const onResize = () => {
      if (window.innerWidth > 768) {
        setMenuOpen(false);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  useGSAP(
    () => {
      gsap.from(navRef.current, {
        y: -80,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        delay: 0.2,
        clearProps: "transform",
      });
    },
    { scope: navRef },
  );

  return (
    <>
      <nav
        ref={navRef}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          padding: "0 clamp(1.25rem, 4vw, 2rem)",
          height: "72px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          backgroundColor: scrolled || menuOpen ? "rgba(5,5,5,0.92)" : "transparent",
          backdropFilter: scrolled || menuOpen ? "blur(12px)" : "none",
          borderBottom:
            scrolled || menuOpen
              ? "1px solid var(--bg-border)"
              : "1px solid transparent",
          transition:
            "background-color 0.3s ease, border-color 0.3s ease, backdrop-filter 0.3s ease",
        }}
      >
        {/* Logo */}
        <Link
          href="/#home"
          onClick={(e) => handleNavClick(e, "/#home")}
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "1.1rem",
            fontWeight: 700,
            color: "var(--text)",
            letterSpacing: "0.05em",
            textTransform: "uppercase",
          }}
        >
          Joji<span style={{ color: "var(--accent)" }}>.</span>
        </Link>

        {/* Desktop links + right actions */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "1.5rem",
          }}
        >
          <ul
            style={{
              display: "flex",
              gap: "2rem",
              listStyle: "none",
              alignItems: "center",
            }}
            className="nav-links"
          >
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "0.875rem",
                    color: "var(--text-muted)",
                    letterSpacing: "0.03em",
                    transition: "color 0.2s",
                  }}
                  onMouseEnter={(e) =>
                    ((e.target as HTMLElement).style.color = "var(--text)")
                  }
                  onMouseLeave={(e) =>
                    ((e.target as HTMLElement).style.color = "var(--text-muted)")
                  }
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <div
            className="nav-right"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.75rem",
            }}
          >
            <LanguageSwitcher />

            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="nav-resume-desktop"
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "0.875rem",
                fontWeight: 600,
                color: "var(--bg)",
                backgroundColor: "var(--accent)",
                padding: "0.45rem 1.1rem",
                borderRadius: "4px",
                letterSpacing: "0.03em",
                transition: "background-color 0.2s",
              }}
              onMouseEnter={(e) =>
                ((e.target as HTMLElement).style.backgroundColor =
                  "var(--accent-light)")
              }
              onMouseLeave={(e) =>
                ((e.target as HTMLElement).style.backgroundColor =
                  "var(--accent)")
              }
            >
              {t.nav.resume}
            </a>

            {/* Mobile hamburger */}
            <button
              type="button"
              aria-label={t.nav.toggleMenu}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((o) => !o)}
              style={{
                display: "none",
                background: "none",
                border: "none",
                cursor: "pointer",
                flexDirection: "column",
                gap: "5px",
                padding: "4px",
              }}
              className="hamburger"
            >
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  style={{
                    display: "block",
                    width: "24px",
                    height: "2px",
                    backgroundColor: "var(--text)",
                    borderRadius: "2px",
                    transition: "transform 0.3s, opacity 0.3s",
                    transform:
                      menuOpen && i === 0
                        ? "translateY(7px) rotate(45deg)"
                        : menuOpen && i === 2
                          ? "translateY(-7px) rotate(-45deg)"
                          : "none",
                    opacity: menuOpen && i === 1 ? 0 : 1,
                  }}
                />
              ))}
            </button>
          </div>
        </div>

        <style>{`
          @media (max-width: 768px) {
            .nav-links,
            .nav-resume-desktop {
              display: none !important;
            }
            .hamburger {
              display: flex !important;
            }
          }
        `}</style>
      </nav>

      {/* Mobile menu drawer (rendered outside <nav> so fixed positioning never traps inside transforms/filters) */}
      {menuOpen && (
        <>
          <div
            aria-hidden="true"
            onClick={() => setMenuOpen(false)}
            style={{
              position: "fixed",
              inset: 0,
              top: "72px",
              zIndex: 104,
              backgroundColor: "rgba(0, 0, 0, 0.45)",
            }}
          />
          <div
            role="menu"
            style={{
              position: "fixed",
              top: "72px",
              left: 0,
              right: 0,
              zIndex: 105,
              backgroundColor: "rgba(5,5,5,0.97)",
              padding: "1.25rem 1.75rem 1.75rem",
              display: "flex",
              flexDirection: "column",
              gap: "0.5rem",
              borderBottom: "1px solid var(--bg-border)",
            }}
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                role="menuitem"
                onClick={(e) => handleNavClick(e, link.href)}
                style={{
                  display: "block",
                  padding: "0.55rem 0",
                  fontFamily: "var(--font-body)",
                  fontSize: "1.05rem",
                  color: "var(--text)",
                }}
              >
                {link.label}
              </Link>
            ))}
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              style={{
                marginTop: "0.5rem",
                fontFamily: "var(--font-body)",
                fontSize: "1rem",
                fontWeight: 600,
                color: "var(--bg)",
                backgroundColor: "var(--accent)",
                padding: "0.7rem 1.2rem",
                borderRadius: "4px",
                textAlign: "center",
              }}
            >
              {t.nav.resume}
            </a>
          </div>
        </>
      )}
    </>
  );
}

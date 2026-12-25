"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { SiteDictionary } from "@/content/site";
import { CONTACT } from "@/content/site";
import { CloseIcon, MenuIcon, PhoneIcon } from "./Icons";

export function Header({ dict }: { dict: SiteDictionary }) {
  const [scrolled, setScrolled] = useState(false);
  const drawerRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    document.documentElement.lang = dict.locale;
  }, [dict.locale]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const openDrawer = () => drawerRef.current?.showModal();
  const closeDrawer = () => drawerRef.current?.close();

  const navItems = [
    { href: "#services", label: dict.nav.services },
    { href: "#about", label: dict.nav.about },
    { href: "#workshop", label: dict.nav.workshop },
    { href: "#order", label: dict.nav.order },
    { href: "#quote", label: dict.nav.quote },
    { href: "#contacts", label: dict.nav.contacts },
  ];

  return (
    <>
      <a href="#main-content" className="skip-link">
        {dict.nav.skipToContent}
      </a>
      <div className="scroll-progress" aria-hidden="true" />

      <header className={`site-header ${scrolled ? "scrolled" : ""}`}>
        <div className="container header-inner">
          <Link href={dict.locale === "bg" ? "/" : "/en"} className="brand-link" aria-label="STEM">
            <img
              src="/stem-logo.svg"
              alt="STEM"
              className="brand-logo"
              width={120}
              height={28}
            />
          </Link>

          <nav className="nav-desktop" aria-label="Primary">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} className="nav-link">
                {item.label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <div className="lang-switch" role="group" aria-label="Language">
              <Link
                href="/"
                className="lang-pill"
                aria-current={dict.locale === "bg" ? "page" : undefined}
              >
                BG
              </Link>
              <Link
                href="/en"
                className="lang-pill"
                aria-current={dict.locale === "en" ? "page" : undefined}
              >
                EN
              </Link>
            </div>

            <a href="#quote" className="btn btn-primary btn-sm header-cta">
              {dict.nav.cta}
            </a>

            <button
              type="button"
              className="mobile-menu-btn"
              onClick={openDrawer}
              aria-label={dict.nav.menuOpen}
            >
              <MenuIcon />
            </button>
          </div>
        </div>
      </header>

      <dialog
        ref={drawerRef}
        className="mobile-drawer"
        aria-label={dict.nav.menuOpen}
        onClick={(e) => {
          if (e.target === drawerRef.current) closeDrawer();
        }}
      >
        <div className="drawer-inner">
          <div className="drawer-top">
            <img
              src="/stem-logo.svg"
              alt="STEM"
              className="brand-logo"
              width={112}
              height={26}
            />
            <button
              type="button"
              className="mobile-menu-btn"
              style={{ display: "inline-flex" }}
              onClick={closeDrawer}
              aria-label={dict.nav.menuClose}
            >
              <CloseIcon />
            </button>
          </div>

          <nav className="drawer-links" aria-label="Mobile navigation">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="drawer-link"
                onClick={closeDrawer}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="drawer-footer">
            <a href="#quote" className="btn btn-primary" onClick={closeDrawer}>
              {dict.hero.primaryCta}
            </a>
            <a href={CONTACT.phoneHref} className="btn btn-outline">
              <PhoneIcon size={16} />
              {CONTACT.phoneDisplay}
            </a>
          </div>
        </div>
      </dialog>
    </>
  );
}

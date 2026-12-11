"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarCheck, Heart, Menu, Phone, X } from "lucide-react";
import { useEffect, useState } from "react";
import Logo from "./Logo";
import { translations, useLanguage } from "./LanguageProvider";

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const { lang, setLang } = useLanguage();
  const t = translations[lang];

  const links = [
    [t.nav.home, "/"],
    [t.nav.about, "/about"],
    [t.nav.services, "/services"],
    [t.nav.ayush, "/ayush"],
    [t.nav.patients, "/patients"],
    [t.nav.camps, "/camps"],
    [t.nav.gallery, "/gallery"],
    [t.nav.donate, "/donate"],
    [t.nav.contact, "/contact"],
  ];

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <>
      <div className="top-utility-bar">
        <div className="container top-utility-inner">
          <div className="top-action-buttons">
            <Link href="/contact#appointment" className="top-btn-opd">
              <CalendarCheck size={14} />
              <span>{t.bookOpd}</span>
            </Link>
            <a href="tel:+919971112055" className="top-btn-phone nowrap-num">
              <Phone size={14} />
              <span>{t.helplineShort}</span>
            </a>
          </div>
          <div className="lang-switcher" role="group" aria-label="Language switch">
            <button
              type="button"
              className={lang === "en" ? "is-active" : ""}
              onClick={() => setLang("en")}
            >
              EN
            </button>
            <button
              type="button"
              className={lang === "hi" ? "is-active" : ""}
              onClick={() => setLang("hi")}
            >
              हिन्दी
            </button>
          </div>
        </div>
      </div>

      <header className="site-header">
        <div className="container masthead-shell">
          <Logo />
          <div className="masthead-right">
            <a href="tel:+919971112055" className="helpline-box">
              <span className="helpline-badge">{t.helplineBadge}</span>
              <span className="helpline-number nowrap-num">
                <Phone size={15} /> +91 99711 12055
              </span>
            </a>
            <Link href="/donate" className="masthead-donate-btn">
              <Heart size={15} />
              <span>{t.nav.donate}</span>
            </Link>
            <Link href="/contact#appointment" className="masthead-opd-btn">
              <CalendarCheck size={16} />
              <span>{t.bookOpd}</span>
            </Link>
            <button
              type="button"
              className="menu-toggle"
              onClick={() => setOpen(!open)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        <nav
          className={open ? "hospital-navbar is-open" : "hospital-navbar"}
          aria-label="Primary navigation"
        >
          <div className="container navbar-inner">
            <div className="nav-links">
              {links.map(([label, href]) => (
                <Link
                  key={href}
                  href={href}
                  className={pathname === href ? "active" : ""}
                >
                  {label}
                </Link>
              ))}
            </div>
            <Link href="/contact#appointment" className="nav-cta">
              <CalendarCheck size={15} />
              <span>{t.opdRegistration}</span>
            </Link>
          </div>
        </nav>

        <div className="notice-ticker" role="region" aria-label="Hospital announcements">
          <div className="container ticker-inner">
            <span className="ticker-label">{t.noticesLabel}</span>
            <div className="ticker-track">
              <p className="ticker-marquee">{t.tickerText}</p>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}

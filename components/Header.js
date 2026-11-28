"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarCheck, MapPin, Menu, Phone, X } from "lucide-react";
import { useEffect, useState } from "react";
import Logo from "./Logo";

const links = [
  ["Home", "/"],
  ["About", "/about"],
  ["Services", "/services"],
  ["AYUSH", "/ayush"],
  ["Patient Corner", "/patients"],
  ["Gallery", "/gallery"],
  ["Contact", "/contact"],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div className="notice-bar">
        <div className="container notice-inner">
          <div className="notice-left">
            <span className="notice-live">
              <i /> Open 24×7 · All 7 Days
            </span>
            <span className="notice-loc">
              <MapPin size={13} /> Pyarepur, Raebareli
            </span>
          </div>
          <a href="tel:+919971112055" className="notice-phone">
            <Phone size={13} /> <span>24×7 Desk:</span> +91 99711 12055
          </a>
        </div>
      </div>

      <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
        <div className="container nav-shell">
          <Logo />
          <nav
            className={open ? "nav-links is-open" : "nav-links"}
            aria-label="Primary navigation"
          >
            {links.map(([label, href]) => (
              <Link
                key={href}
                href={href}
                className={pathname === href ? "active" : ""}
              >
                {label}
              </Link>
            ))}
            <Link href="/contact#appointment" className="nav-cta">
              <CalendarCheck size={16} />
              <span>Book OPD</span>
            </Link>
          </nav>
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
      </header>
    </>
  );
}

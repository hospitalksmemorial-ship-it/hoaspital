"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Phone, X } from "lucide-react";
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
  const pathname = usePathname();
  useEffect(() => setOpen(false), [pathname]);

  return (
    <>
      <div className="notice-bar">
        <div className="container notice-inner">
          <span><i /> Open 24 hours · 7 days a week</span>
          <a href="tel:+919971112055"><Phone size={14} /> +91 99711 12055</a>
        </div>
      </div>
      <header className="site-header">
        <div className="container nav-shell">
          <Logo />
          <nav className={open ? "nav-links is-open" : "nav-links"} aria-label="Primary navigation">
            {links.map(([label, href]) => (
              <Link key={href} href={href} className={pathname === href ? "active" : ""}>{label}</Link>
            ))}
            <Link href="/contact#appointment" className="nav-cta">Book appointment</Link>
          </nav>
          <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </header>
    </>
  );
}

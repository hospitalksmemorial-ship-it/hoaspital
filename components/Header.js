"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarCheck, Clock3, Menu, Phone, X } from "lucide-react";
import { useEffect, useState } from "react";
import Logo from "./Logo";

const links = [
  ["Home", "/"],
  ["About Hospital", "/about"],
  ["Departments & Services", "/services"],
  ["AYUSH Wing", "/ayush"],
  ["Patient Corner", "/patients"],
  ["Gallery", "/gallery"],
  ["Contact & OPD", "/contact"],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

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
              <span>Book OPD</span>
            </Link>
            <a href="tel:+919971112055" className="top-btn-phone nowrap-num">
              <Phone size={14} />
              <span>24×7: +91 99711 12055</span>
            </a>
          </div>
          <div className="utility-right-info">
            <Clock3 size={13} />
            <span>Open 24 Hours · All 7 Days</span>
          </div>
        </div>
      </div>

      <header className="site-header">
        <div className="container masthead-shell">
          <Logo />
          <div className="masthead-right">
            <a href="tel:+919971112055" className="helpline-box">
              <span className="helpline-badge">24×7 HELPLINE</span>
              <span className="helpline-number nowrap-num">
                <Phone size={15} /> +91 99711 12055
              </span>
            </a>
            <Link href="/contact#appointment" className="masthead-opd-btn">
              <CalendarCheck size={16} />
              <span>Book OPD</span>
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
              <span>OPD Registration</span>
            </Link>
          </div>
        </nav>

        <div className="notice-ticker" role="region" aria-label="Hospital announcements">
          <div className="container ticker-inner">
            <span className="ticker-label">NOTICES</span>
            <div className="ticker-track">
              <p className="ticker-marquee">
                OPD &amp; 24×7 Helpline Active (+91 99711 12055) · AYUSH &amp; Ayurveda,
                Panchakarma, Physiotherapy, Audiology &amp; Speech Therapy Services Available ·
                Please call before visiting to confirm specialist OPD timing.
              </p>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}

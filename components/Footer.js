"use client";

import Link from "next/link";
import { Clock3, ExternalLink, Facebook, Mail, MapPin, Phone } from "lucide-react";
import Logo from "./Logo";
import { translations, useLanguage } from "./LanguageProvider";

export default function Footer() {
  const { lang } = useLanguage();
  const t = translations[lang];

  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-lead">
          <Logo light />
          <p>{t.footer.desc}</p>
          <div className="footer-hours-tag">
            <Clock3 size={15} /> {t.footer.hours}
          </div>
        </div>

        <div className="footer-col">
          <h3>{t.footer.linksTitle}</h3>
          <Link href="/">{t.nav.home}</Link>
          <Link href="/about">{t.nav.about}</Link>
          <Link href="/services">{t.nav.services}</Link>
          <Link href="/ayush">{t.nav.ayush}</Link>
          <Link href="/patients">{t.nav.patients}</Link>
          <Link href="/camps">{t.nav.camps}</Link>
          <Link href="/gallery">{t.nav.gallery}</Link>
          <Link href="/donate">{t.nav.donate}</Link>
          <Link href="/contact#appointment">{t.nav.contact}</Link>
        </div>

        <div className="footer-col">
          <h3>{t.footer.addressTitle}</h3>
          <p>
            <MapPin size={16} />
            <span>{t.footer.address}</span>
          </p>
          <a href="tel:+919971112055" className="nowrap-num">
            <Phone size={16} /> +91 99711 12055 {t.footer.helplineSuffix}
          </a>
          <a href="mailto:ksmemorialhospitaltrust@gmail.com">
            <Mail size={16} /> ksmemorialhospitaltrust@gmail.com
          </a>
          <a
            href="https://www.facebook.com/profile.php?id=61596562225982"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Facebook size={16} /> {lang === "hi" ? "फेसबुक पेज" : "Facebook Page"}
          </a>
          <a
            href="https://share.google/86eWov8hN5KfhXZau"
            target="_blank"
            rel="noopener noreferrer"
          >
            <ExternalLink size={16} />{" "}
            {lang === "hi" ? "गूगल बिज़नेस प्रोफ़ाइल" : "Google Business Profile"}
          </a>
        </div>
      </div>

      <div className="footer-bottom-bar">
        <div className="container footer-bottom">
          <span>
            © {new Date().getFullYear()} {t.footer.copyright}
          </span>
          <span>{t.footer.motto}</span>
          <span>
            Created by{" "}
            <a
              href="https://codeorbit.cloud"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "#ffd166", textDecoration: "underline", fontWeight: 600 }}
            >
              codeorbit.cloud
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}

"use client";

import Link from "next/link";
import { CalendarCheck, PhoneCall } from "lucide-react";
import { translations, useLanguage } from "./LanguageProvider";

export default function CTA() {
  const { lang } = useLanguage();
  const t = translations[lang].cta;

  return (
    <section className="section cta-section">
      <div className="container cta-panel">
        <div>
          <span className="section-tag cta-tag">{t.tag}</span>
          <h2>{t.title}</h2>
          <p>{t.desc}</p>
        </div>
        <div className="cta-actions">
          <a className="btn btn-white nowrap-num" href="tel:+919971112055">
            <PhoneCall size={18} /> {t.callBtn}
          </a>
          <Link className="btn btn-outline-light" href="/contact#appointment">
            <CalendarCheck size={18} /> {t.bookBtn}
          </Link>
        </div>
      </div>
    </section>
  );
}

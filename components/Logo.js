"use client";

import Link from "next/link";
import { translations, useLanguage } from "./LanguageProvider";

export default function Logo({ light = false }) {
  const { lang } = useLanguage();
  const t = translations[lang];

  return (
    <Link
      className={`brand ${light ? "brand-light" : ""}`}
      href="/"
      aria-label="K.S. Memorial Hospital home"
    >
      <span className="brand-mark" aria-hidden="true">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
          <rect x="9.5" y="3" width="5" height="18" rx="1" fill="currentColor" />
          <rect x="3" y="9.5" width="18" height="5" rx="1" fill="currentColor" />
        </svg>
      </span>
      <span className="brand-copy">
        <strong>{t.brandName}</strong>
        <small>{t.brandSub}</small>
      </span>
    </Link>
  );
}

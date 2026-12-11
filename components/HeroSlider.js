"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CalendarCheck,
  Clock3,
  MapPin,
  PhoneCall,
  Stethoscope,
} from "lucide-react";
import { translations, useLanguage } from "./LanguageProvider";

export default function HeroSlider() {
  const { lang } = useLanguage();
  const t = translations[lang].hero;
  const mainSlide = t.slides[0];

  return (
    <section className="portal-hero-section" aria-label="Hospital banner and OPD info">
      <div className="container portal-hero-grid">
        <div className="hero-slider hero-static-banner">
          <div className="hero-slide">
            <Image
              src="/images/hospital-hero-hd.jpg"
              alt="K.S. Memorial Hospital campus in Raebareli"
              fill
              priority
              quality={95}
              sizes="(max-width: 980px) 100vw, 66vw"
              style={{ objectPosition: "center top" }}
            />
            <div className="hero-clear-shade" />
            <div className="hero-slide-caption">
              <span className="hero-slide-badge">{mainSlide.badge}</span>
              <h1>{mainSlide.title}</h1>
              <p>{mainSlide.subtitle}</p>
            </div>
          </div>
        </div>

        <aside className="opd-sidebar-box" aria-label="OPD and helpline desk">
          <div className="opd-sidebar-head">
            <Stethoscope size={18} />
            <h2>{t.deskTitle}</h2>
          </div>
          <div className="opd-sidebar-body">
            <div className="opd-info-row">
              <Clock3 size={17} />
              <div>
                <small>{t.hoursLabel}</small>
                <strong>{t.hoursValue}</strong>
              </div>
            </div>
            <div className="opd-info-row">
              <PhoneCall size={17} />
              <div>
                <small>{t.helplineLabel}</small>
                <a href="tel:+919971112055" className="nowrap-num">
                  <strong>+91 99711 12055</strong>
                </a>
              </div>
            </div>
            <div className="opd-info-row">
              <MapPin size={17} />
              <div>
                <small>{t.addressLabel}</small>
                <strong>{t.addressValue}</strong>
              </div>
            </div>

            <div className="opd-sidebar-note">{t.deskNote}</div>

            <div className="opd-sidebar-actions">
              <Link className="btn btn-primary" href="/contact#appointment">
                <CalendarCheck size={17} /> {t.bookBtn}
              </Link>
              <Link className="btn btn-outline" href="/services">
                {t.deptsBtn} <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}

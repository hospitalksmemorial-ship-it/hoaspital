"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CalendarCheck,
  ChevronLeft,
  ChevronRight,
  Clock3,
  MapPin,
  PhoneCall,
  Stethoscope,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { translations, useLanguage } from "./LanguageProvider";

const slideImages = [
  { image: "/images/hospital-hero-hd.jpg", alt: "K.S. Memorial Hospital campus in Raebareli" },
  { image: "/images/doctor-consultation.jpg", alt: "Doctor consulting with patient in OPD" },
  { image: "/images/ayush-clinic.jpg", alt: "AYUSH and Ayurveda wellness department" },
  { image: "/images/physiotherapy.jpg", alt: "Physiotherapy and rehabilitation session" },
  { image: "/images/audiology.jpg", alt: "Audiology and hearing assessment clinic" },
];

export default function HeroSlider() {
  const trackRef = useRef(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const { lang } = useLanguage();
  const t = translations[lang].hero;

  const goTo = (index) => {
    const next = (index + slideImages.length) % slideImages.length;
    setActive(next);
    if (trackRef.current) {
      trackRef.current.scrollTo({
        left: next * trackRef.current.clientWidth,
        behavior: "smooth",
      });
    }
  };

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setActive((prev) => {
        const next = (prev + 1) % slideImages.length;
        if (trackRef.current) {
          trackRef.current.scrollTo({
            left: next * trackRef.current.clientWidth,
            behavior: "smooth",
          });
        }
        return next;
      });
    }, 5200);
    return () => clearInterval(id);
  }, [paused]);

  const handleScroll = () => {
    const el = trackRef.current;
    if (!el || !el.clientWidth) return;
    const idx = Math.round(el.scrollLeft / el.clientWidth);
    if (idx !== active && idx >= 0 && idx < slideImages.length) {
      setActive(idx);
    }
  };

  return (
    <section className="portal-hero-section" aria-label="Hospital banner and OPD info">
      <div className="container portal-hero-grid">
        <div
          className="hero-slider"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onTouchStart={() => setPaused(true)}
          onTouchEnd={() => setPaused(false)}
        >
          <div className="hero-track" ref={trackRef} onScroll={handleScroll}>
            {slideImages.map((media, i) => {
              const copy = t.slides[i];
              return (
                <div className="hero-slide" key={media.image}>
                  <Image
                    src={media.image}
                    alt={media.alt}
                    fill
                    priority={i === 0}
                    quality={95}
                    sizes="(max-width: 980px) 100vw, 66vw"
                    style={i === 0 ? { objectPosition: "center top" } : undefined}
                  />
                  <div className="hero-clear-shade" />
                  <div className="hero-slide-caption">
                    <span className="hero-slide-badge">{copy.badge}</span>
                    <h1>{copy.title}</h1>
                    <p>{copy.subtitle}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <button
            type="button"
            className="slider-arrow prev"
            aria-label="Previous banner"
            onClick={() => goTo(active - 1)}
          >
            <ChevronLeft size={20} />
          </button>
          <button
            type="button"
            className="slider-arrow next"
            aria-label="Next banner"
            onClick={() => goTo(active + 1)}
          >
            <ChevronRight size={20} />
          </button>

          <div className="slider-dots" role="tablist" aria-label="Banner slides">
            {slideImages.map((s, i) => (
              <button
                key={s.image}
                type="button"
                role="tab"
                aria-selected={active === i}
                aria-label={`Banner ${i + 1}: ${t.slides[i].title}`}
                className={active === i ? "is-active" : ""}
                onClick={() => goTo(i)}
              />
            ))}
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

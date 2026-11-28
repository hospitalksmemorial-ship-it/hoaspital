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
  ShieldCheck,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

const slides = [
  {
    image: "/images/hospital-hero-hd.jpg",
    alt: "K.S. Memorial Hospital modern campus in Raebareli",
    badge: "24×7 Hospital · AYUSH & Rehab · Raebareli",
    title: "K.S. Memorial Hospital",
    subtitle:
      "Compassionate medical care, holistic AYUSH wellness and multidisciplinary rehabilitation under one roof.",
  },
  {
    image: "/images/doctor-consultation.jpg",
    alt: "Doctor consulting with patient in OPD",
    badge: "OPD & Clinical Consultation",
    title: "Expert OPD Consultation",
    subtitle:
      "Patient-first clinical guidance with qualified practitioners focused on safety, clarity and dignity.",
  },
  {
    image: "/images/ayush-clinic.jpg",
    alt: "AYUSH and Ayurveda wellness department",
    badge: "AYUSH & Panchakarma Unit",
    title: "AYUSH & Ayurveda Care",
    subtitle:
      "Traditional healing, Panchakarma therapies, lifestyle guidance and preventive natural wellness.",
  },
  {
    image: "/images/physiotherapy.jpg",
    alt: "Physiotherapy and rehabilitation session",
    badge: "Physiotherapy & Mobility",
    title: "Physiotherapy & Rehab",
    subtitle:
      "Structured pain relief, strength training, neurological and post-surgical recovery support.",
  },
  {
    image: "/images/audiology.jpg",
    alt: "Audiology and hearing assessment clinic",
    badge: "Speech & Hearing Care",
    title: "Speech & Hearing Care",
    subtitle:
      "Pure tone audiometry, hearing-aid support, tinnitus care and speech-language therapy.",
  },
];

export default function HeroSlider() {
  const trackRef = useRef(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  const goTo = (index) => {
    const next = (index + slides.length) % slides.length;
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
        const next = (prev + 1) % slides.length;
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
    if (idx !== active && idx >= 0 && idx < slides.length) {
      setActive(idx);
    }
  };

  return (
    <section
      className="hero-slider"
      aria-label="Hospital highlights"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
      onTouchEnd={() => setPaused(false)}
    >
      <div className="hero-track" ref={trackRef} onScroll={handleScroll}>
        {slides.map((slide, i) => (
          <div className="hero-slide" key={slide.image}>
            <Image
              src={slide.image}
              alt={slide.alt}
              fill
              priority={i === 0}
              quality={95}
              sizes="100vw"
            />
            <div className="hero-clear-shade" />
            <div className="container hero-slide-inner">
              <div className="hero-slide-layout">
                <div className="hero-slide-copy">
                  <span className="hero-kicker">
                    <ShieldCheck size={15} /> {slide.badge}
                  </span>
                  <h1>{slide.title}</h1>
                  <p className="hero-slide-sub">{slide.subtitle}</p>
                  <div className="hero-slide-actions">
                    <Link
                      className="btn btn-primary hero-book-btn"
                      href="/contact#appointment"
                    >
                      <CalendarCheck size={19} /> Book Appointment
                    </Link>
                    <a
                      className="btn btn-glass"
                      href="tel:+919971112055"
                    >
                      <PhoneCall size={18} /> +91 99711 12055
                    </a>
                  </div>
                </div>

                <aside className="hero-info-card" aria-label="Quick hospital information">
                  <div className="live-dot">
                    <i /> <span>Hospital Desk Active 24×7</span>
                  </div>
                  <h3>Plan Your Visit</h3>
                  <p>
                    Call ahead to confirm OPD timings, AYUSH practitioners, or rehabilitation slots.
                  </p>
                  <div className="hero-info-list">
                    <div>
                      <Clock3 size={17} />
                      <span>
                        <small>Hours</small>
                        <b>Open 24 Hours · 7 Days</b>
                      </span>
                    </div>
                    <div>
                      <MapPin size={17} />
                      <span>
                        <small>Location</small>
                        <b>Pyarepur, Harchandpur, Raebareli</b>
                      </span>
                    </div>
                  </div>
                  <Link href="/services" className="hero-info-link">
                    Explore all departments <ArrowRight size={16} />
                  </Link>
                </aside>
              </div>
            </div>
          </div>
        ))}
      </div>

      <button
        type="button"
        className="slider-arrow prev"
        aria-label="Previous banner"
        onClick={() => goTo(active - 1)}
      >
        <ChevronLeft size={22} />
      </button>
      <button
        type="button"
        className="slider-arrow next"
        aria-label="Next banner"
        onClick={() => goTo(active + 1)}
      >
        <ChevronRight size={22} />
      </button>

      <div className="slider-dots" role="tablist" aria-label="Banner slides">
        {slides.map((s, i) => (
          <button
            key={s.image}
            type="button"
            role="tab"
            aria-selected={active === i}
            aria-label={`Banner ${i + 1}: ${s.title}`}
            className={active === i ? "is-active" : ""}
            onClick={() => goTo(i)}
          />
        ))}
      </div>
    </section>
  );
}

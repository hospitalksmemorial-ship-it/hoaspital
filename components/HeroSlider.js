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

const slides = [
  {
    image: "/images/hospital-hero-hd.jpg",
    alt: "K.S. Memorial Hospital campus in Raebareli",
    badge: "Hospital Campus",
    title: "K.S. Memorial Hospital, Raebareli",
    subtitle: "24×7 Healthcare, AYUSH, Physiotherapy, Audiology & Rehabilitation Services",
  },
  {
    image: "/images/doctor-consultation.jpg",
    alt: "Doctor consulting with patient in OPD",
    badge: "OPD Services",
    title: "OPD & Clinical Consultation",
    subtitle: "Patient-first medical guidance and coordinated multidisciplinary care",
  },
  {
    image: "/images/ayush-clinic.jpg",
    alt: "AYUSH and Ayurveda wellness department",
    badge: "AYUSH Wing",
    title: "AYUSH & Ayurveda Department",
    subtitle: "Traditional Ayurveda, Panchakarma therapy and preventive health care",
  },
  {
    image: "/images/physiotherapy.jpg",
    alt: "Physiotherapy and rehabilitation session",
    badge: "Rehabilitation",
    title: "Physiotherapy & Rehabilitation Unit",
    subtitle: "Pain management, mobility recovery and post-surgical physiotherapy",
  },
  {
    image: "/images/audiology.jpg",
    alt: "Audiology and hearing assessment clinic",
    badge: "Speech & Hearing",
    title: "Audiology & Speech Therapy",
    subtitle: "Hearing assessment, pure tone audiometry and speech-language support",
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
            {slides.map((slide, i) => (
              <div className="hero-slide" key={slide.image}>
                <Image
                  src={slide.image}
                  alt={slide.alt}
                  fill
                  priority={i === 0}
                  quality={95}
                  sizes="(max-width: 980px) 100vw, 66vw"
                />
                <div className="hero-clear-shade" />
                <div className="hero-slide-caption">
                  <span className="hero-slide-badge">{slide.badge}</span>
                  <h1>{slide.title}</h1>
                  <p>{slide.subtitle}</p>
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
        </div>

        <aside className="opd-sidebar-box" aria-label="OPD and helpline desk">
          <div className="opd-sidebar-head">
            <Stethoscope size={18} />
            <h2>OPD &amp; Hospital Desk</h2>
          </div>
          <div className="opd-sidebar-body">
            <div className="opd-info-row">
              <Clock3 size={17} />
              <div>
                <small>Hospital Hours</small>
                <strong>Open 24 Hours · All 7 Days</strong>
              </div>
            </div>
            <div className="opd-info-row">
              <PhoneCall size={17} />
              <div>
                <small>24×7 Helpline &amp; Enquiry</small>
                <a href="tel:+919971112055" className="nowrap-num">
                  <strong>+91 99711 12055</strong>
                </a>
              </div>
            </div>
            <div className="opd-info-row">
              <MapPin size={17} />
              <div>
                <small>Hospital Address</small>
                <strong>Gram Pyarepur, Post Harchandpur, Raebareli (UP)</strong>
              </div>
            </div>

            <div className="opd-sidebar-note">
              Please call the hospital desk before arriving to confirm specialist OPD
              availability.
            </div>

            <div className="opd-sidebar-actions">
              <Link className="btn btn-primary" href="/contact#appointment">
                <CalendarCheck size={17} /> Book OPD Appointment
              </Link>
              <Link className="btn btn-outline" href="/services">
                View All Departments <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}

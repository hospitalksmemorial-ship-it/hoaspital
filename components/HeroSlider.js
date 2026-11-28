"use client";

import Image from "next/image";
import Link from "next/link";
import { CalendarCheck, ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const slides = [
  {
    image: "/images/hospital-hero-hd.jpg",
    alt: "K.S. Memorial Hospital modern campus in Raebareli",
    title: "K.S. Memorial Hospital",
    subtitle: "24×7 Healthcare, AYUSH & Rehabilitation in Raebareli",
  },
  {
    image: "/images/doctor-consultation.jpg",
    alt: "Doctor consulting with patient in OPD",
    title: "Expert OPD Consultation",
    subtitle: "Compassionate doctors & patient-first clinical guidance",
  },
  {
    image: "/images/ayush-clinic.jpg",
    alt: "AYUSH and Ayurveda wellness department",
    title: "AYUSH & Ayurveda Care",
    subtitle: "Traditional healing, Panchakarma & preventive wellness",
  },
  {
    image: "/images/physiotherapy.jpg",
    alt: "Physiotherapy and rehabilitation session",
    title: "Physiotherapy & Rehab",
    subtitle: "Pain relief, mobility recovery & post-surgical support",
  },
  {
    image: "/images/audiology.jpg",
    alt: "Audiology and hearing assessment clinic",
    title: "Speech & Hearing Care",
    subtitle: "Audiology testing, hearing-aid support & speech therapy",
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
    }, 4500);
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
      <div
        className="hero-track"
        ref={trackRef}
        onScroll={handleScroll}
      >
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
              <div className="hero-slide-copy">
                <h1>{slide.title}</h1>
                <p className="hero-slide-sub">{slide.subtitle}</p>
                <Link className="btn btn-primary hero-book-btn" href="/contact#appointment">
                  <CalendarCheck size={19} /> Book Appointment
                </Link>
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

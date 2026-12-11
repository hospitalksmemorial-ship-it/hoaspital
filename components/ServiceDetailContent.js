"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, CalendarCheck, Check, Leaf, PhoneCall, Sparkles } from "lucide-react";
import PageHero from "@/components/PageHero";
import CTA from "@/components/CTA";
import { useLanguage } from "@/components/LanguageProvider";

export default function ServiceDetailContent({ service }) {
  const { lang } = useLanguage();
  const t = service[lang] || service.en;

  return (
    <>
      <PageHero
        eyebrow={t.eyebrow}
        title={t.title}
        text={t.heroText}
        image={service.heroImage}
      />

      <section className="section">
        <div className="container intro-grid">
          <div className="image-stack">
            <div className="image-main tall">
              <Image
                src={service.sideImage}
                alt={t.metaTitle}
                fill
                sizes="(max-width: 800px) 100vw, 45vw"
              />
            </div>
            <div className="experience-chip green">
              <Leaf size={20} />
              <span>
                <strong>{t.chipTitle}</strong>
                {t.chipSub}
              </span>
            </div>
          </div>

          <div className="section-copy">
            <span className="section-tag">{t.overviewTag}</span>
            <h2>{t.overviewTitle}</h2>
            <p className="lead">{t.overviewLead}</p>
            <p>{t.overviewBody}</p>
            <div className="ayush-icons">
              {t.highlights.map((item) => (
                <span key={item}>
                  <Check size={16} /> {item}
                </span>
              ))}
            </div>
            <div className="service-detail-actions">
              <Link className="btn btn-primary" href="/contact#appointment">
                <CalendarCheck size={17} />{" "}
                {lang === "hi" ? "OPD अपॉइंटमेंट बुक करें" : "Book OPD Appointment"}
              </Link>
              <Link className="btn btn-outline" href="/services">
                <ArrowLeft size={17} />{" "}
                {lang === "hi" ? "सभी सेवाएँ देखें" : "All Services"}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section treatment-section">
        <div className="container treatment-grid">
          <div>
            <span className="section-tag eyebrow-light">{t.listTag}</span>
            <h2>{t.listTitle}</h2>
            <p>{t.listDesc}</p>
            <div className="treatment-list">
              {t.treatments.map((x) => (
                <span key={x}>
                  <Check size={16} />
                  {x}
                </span>
              ))}
            </div>
            <div className="service-detail-call">
              <a className="btn btn-white nowrap-num" href="tel:+919971112055">
                <PhoneCall size={17} /> +91 99711 12055
              </a>
            </div>
          </div>

          <div className="treatment-visual">
            <Image
              src={service.visualImage}
              alt={t.metaTitle}
              fill
              sizes="(max-width: 800px) 100vw, 42vw"
            />
            <div className="visual-caption">
              <Sparkles size={20} />
              <span>
                <b>{t.visualTitle}</b>
                {t.visualSub}
              </span>
            </div>
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}

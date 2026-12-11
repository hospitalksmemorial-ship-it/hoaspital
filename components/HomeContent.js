"use client";

import Image from "next/image";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  AudioLines,
  CalendarCheck,
  Check,
  Ear,
  Heart,
  HeartHandshake,
  Leaf,
  PhoneCall,
  Stethoscope,
} from "lucide-react";
import HeroSlider from "@/components/HeroSlider";
import ServiceCard from "@/components/ServiceCard";
import CertificatesSection from "@/components/CertificatesSection";
import CTA from "@/components/CTA";
import { translations, useLanguage } from "@/components/LanguageProvider";

const serviceMedia = [
  { image: "/images/ayush-clinic.jpg", icon: Leaf, href: "/ayush" },
  { image: "/images/physiotherapy.jpg", icon: Activity, href: "/services/physiotherapy" },
  { image: "/images/audiology.jpg", icon: Ear, href: "/services/audiology" },
];

const quickIcons = [CalendarCheck, Leaf, Heart, PhoneCall];
const whyIcons = [Stethoscope, HeartHandshake, Leaf, AudioLines];

export default function HomeContent() {
  const { lang } = useLanguage();
  const t = translations[lang].home;

  return (
    <>
      <HeroSlider />

      <section className="portal-quick-section" aria-label="Quick hospital services">
        <div className="container portal-quick-grid">
          {t.quickLinks.map((item, idx) => {
            const Icon = quickIcons[idx];
            const inner = (
              <>
                <span className="portal-quick-icon">
                  <Icon size={21} />
                </span>
                <div>
                  <strong>{item.title}</strong>
                  <small className={item.external ? "nowrap-num" : undefined}>
                    {item.subtitle}
                  </small>
                </div>
                <ArrowRight size={16} className="portal-quick-arrow" />
              </>
            );
            return item.external ? (
              <a className="portal-quick-card" key={item.href} href={item.href}>
                {inner}
              </a>
            ) : (
              <Link className="portal-quick-card" key={item.href} href={item.href}>
                {inner}
              </Link>
            );
          })}
        </div>
      </section>

      <section className="section intro-section">
        <div className="container intro-grid">
          <div className="hospital-photo-frame">
            <div className="image-main">
              <Image
                src="/images/doctor-consultation.jpg"
                alt="Doctor consulting with patients at K.S. Memorial Hospital"
                fill
                sizes="(max-width: 800px) 100vw, 45vw"
              />
            </div>
            <div className="photo-caption-bar">
              <HeartHandshake size={18} />
              <span>{t.photoCaption}</span>
            </div>
          </div>

          <div className="section-copy">
            <span className="section-tag">{t.aboutTag}</span>
            <h2>{t.aboutTitle}</h2>
            <p className="lead">{t.aboutLead}</p>
            <p>{t.aboutBody}</p>
            <ul className="check-list">
              {t.aboutChecks.map((text) => (
                <li key={text}>
                  <Check size={17} /> {text}
                </li>
              ))}
            </ul>
            <Link className="text-link" href="/about">
              {t.aboutLink} <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section opd-directory-section" aria-label="OPD Department Directory">
        <div className="container">
          <div className="section-heading split-heading">
            <div>
              <span className="section-tag">{t.opdTag}</span>
              <h2>{t.opdTitle}</h2>
            </div>
            <p>
              {t.opdLeadPre}{" "}
              <a href="tel:+919971112055" className="inline-phone nowrap-num">
                +91 99711 12055
              </a>{" "}
              {t.opdLeadPost}
            </p>
          </div>

          <div className="opd-table-wrap">
            <table className="opd-table">
              <thead>
                <tr>
                  <th>{t.thDept}</th>
                  <th>{t.thServices}</th>
                  <th>{t.thAvail}</th>
                  <th>{t.thAction}</th>
                </tr>
              </thead>
              <tbody>
                {t.opdRows.map((row) => (
                  <tr key={row.dept}>
                    <td data-label={t.thDept}>
                      <strong>{row.dept}</strong>
                    </td>
                    <td data-label={t.thServices}>{row.focus}</td>
                    <td data-label={t.thAvail}>
                      <span className="opd-status-pill">{row.availability}</span>
                    </td>
                    <td data-label={t.thAction}>
                      <Link href={row.href} className="table-action-link">
                        {t.viewBook} <ArrowRight size={14} />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section services-section">
        <div className="container">
          <div className="section-heading split-heading">
            <div>
              <span className="section-tag">{t.deptTag}</span>
              <h2>{t.deptTitle}</h2>
            </div>
            <p>{t.deptDesc}</p>
          </div>
          <div className="service-grid">
            {t.cards.map((card, i) => (
              <ServiceCard
                key={card.title}
                image={serviceMedia[i].image}
                icon={serviceMedia[i].icon}
                href={serviceMedia[i].href}
                tag={card.tag}
                title={card.title}
                text={card.text}
                ctaLabel={t.viewDept}
              />
            ))}
          </div>
          <div className="center-action">
            <Link className="btn btn-primary" href="/services">
              {t.viewAllDepts} <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section ayush-feature">
        <div className="container ayush-panel">
          <div className="ayush-image">
            <Image
              src="/images/panchakarma.jpg"
              alt="Traditional Panchakarma therapy"
              fill
              sizes="(max-width: 800px) 100vw, 50vw"
            />
          </div>
          <div className="ayush-copy">
            <span className="section-tag ayush-tag">{t.ayushTag}</span>
            <h2>{t.ayushTitle}</h2>
            <p>{t.ayushDesc}</p>
            <div className="pill-list">
              {t.ayushPills.map((pill) => (
                <span key={pill}>{pill}</span>
              ))}
            </div>
            <Link className="btn btn-primary" href="/ayush">
              {t.ayushBtn} <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section why-section">
        <div className="container why-grid">
          <div className="section-copy">
            <span className="section-tag">{t.whyTag}</span>
            <h2>{t.whyTitle}</h2>
            <p className="lead">{t.whyLead}</p>
            <Link className="btn btn-outline" href="/contact">
              {t.whyBtn} <ArrowRight size={17} />
            </Link>
          </div>
          <div className="feature-grid">
            {t.whyItems.map((item, idx) => {
              const Icon = whyIcons[idx];
              return (
                <article key={item.title}>
                  <span>
                    <Icon size={20} />
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section visit-section">
        <div className="container">
          <div className="section-heading centered">
            <span className="section-tag">{t.visitTag}</span>
            <h2>{t.visitTitle}</h2>
            <p>{t.visitDesc}</p>
          </div>
          <div className="steps">
            {t.visitSteps.map((step) => (
              <article key={step.badge}>
                <span className="step-badge">{step.badge}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CertificatesSection />

      <CTA />
    </>
  );
}

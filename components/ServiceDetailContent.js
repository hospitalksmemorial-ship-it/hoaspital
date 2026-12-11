"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, CalendarCheck, Check, HelpCircle, Leaf, PhoneCall, Sparkles } from "lucide-react";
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

      <section className="section detail-when-section">
        <div className="container">
          <div className="section-heading centered">
            <span className="section-tag">{t.eyebrow}</span>
            <h2>{t.whenTitle}</h2>
            <p>{t.whenSub}</p>
          </div>
          <div className="detail-when-grid">
            {t.whenToVisit.map((item) => (
              <article className="detail-when-card" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {t.subServices && t.subServices.length > 0 && (
        <section className="section offered-services-section">
          <div className="container">
            <div className="section-heading split-heading">
              <div>
                <span className="section-tag">{t.subServicesTag}</span>
                <h2>{t.subServicesTitle}</h2>
              </div>
              <p>{t.subServicesNote}</p>
            </div>

            <div className="offered-grid">
              {t.subServices.map((item) => (
                <Link href={item.href} key={item.href} className="offered-card">
                  <div className="offered-img">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 760px) 100vw, 25vw"
                    />
                    <span className="offered-num">{item.num}</span>
                  </div>
                  <div className="offered-body">
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                    <span className="offered-link">
                      {lang === "hi" ? "पूरी जानकारी देखें" : "View Details"}{" "}
                      <ArrowUpRight size={15} />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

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

      <section className="section detail-how-section">
        <div className="container">
          <div className="section-heading centered">
            <span className="section-tag">{t.overviewTag}</span>
            <h2>{t.howTitle}</h2>
          </div>
          <div className="steps steps-four">
            {t.howItWorks.map((s) => (
              <article key={s.step}>
                <span className="step-badge">{s.step}</span>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </article>
            ))}
          </div>

          {t.homeTips && (
            <div className="detail-tips-box">
              <h3>{t.tipsTitle}</h3>
              <ul className="detail-tips-list">
                {t.homeTips.map((tip) => (
                  <li key={tip}>
                    <Check size={16} /> {tip}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      <section className="section detail-faq-section">
        <div className="container">
          <div className="section-heading centered">
            <span className="section-tag">{lang === "hi" ? "सवाल-जवाब" : "FAQ"}</span>
            <h2>{t.faqTitle}</h2>
          </div>
          <div className="detail-faq-grid">
            {t.faqs.map((faq) => (
              <article className="detail-faq-card" key={faq.q}>
                <h3>
                  <HelpCircle size={18} /> {faq.q}
                </h3>
                <p>{faq.a}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}

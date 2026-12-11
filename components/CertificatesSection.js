"use client";

import Image from "next/image";
import { Expand, ShieldCheck, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";

const certsByLang = {
  en: {
    tag: "Government Registration & Recognition",
    title: "Official Registration Certificates",
    desc: "K.S. Memorial Hospital is officially registered under the Government of Uttar Pradesh (CMO / District Registering Authority, Rae Bareli and AYUSH Department, UP). Tap any certificate to view full size.",
    viewFull: "Tap to view full certificate",
    items: [
      {
        image: "/images/cert-cmo-raebareli.jpg",
        badge: "Reg. No: 0915800004",
        title: "Certificate of Provisional Registration",
        authority: "Government of Uttar Pradesh · Chief Medical Officer (CMO), Rae Bareli",
        detail:
          "Registered under The Clinical Establishments Act, 2010 for Hospital, Physiotherapy, Day Care Centre, Audiology & Speech Language Pathology (Ayurveda, Yoga, Naturopathy). Issued: 08/01/2026.",
      },
      {
        image: "/images/cert-ayush-up.jpg",
        badge: "Reg. No: AYUSH-2026-000018",
        title: "AYUSH Clinical Establishment Registration",
        authority: "Government of Uttar Pradesh · AYUSH Department (Ayurveda), Rae Bareli",
        detail:
          "Registered for IPD & OPD Hospital services (49 Beds) · Person In-charge: Dr. Ajay Maurya (BAMS). Valid: 04/11/2026 to 04/11/2031.",
      },
    ],
  },
  hi: {
    tag: "सरकारी पंजीकरण एवं मान्यता",
    title: "अस्पताल के आधिकारिक पंजीकरण प्रमाणपत्र",
    desc: "के.एस. मेमोरियल हॉस्पिटल उत्तर प्रदेश सरकार (मुख्य चिकित्सा अधिकारी / जिला पंजीकरण प्राधिकरण, रायबरेली एवं आयुष विभाग, उ.प्र.) द्वारा आधिकारिक रूप से पंजीकृत है। बड़ा देखने के लिए प्रमाणपत्र पर क्लिक करें।",
    viewFull: "पूरा प्रमाणपत्र देखने के लिए क्लिक करें",
    items: [
      {
        image: "/images/cert-cmo-raebareli.jpg",
        badge: "पंजीकरण सं.: 0915800004",
        title: "अनंतिम पंजीकरण प्रमाणपत्र (CMO, रायबरेली)",
        authority: "उत्तर प्रदेश सरकार · मुख्य चिकित्सा अधिकारी (CMO), रायबरेली",
        detail:
          "क्लिनिकल एस्टैब्लिशमेंट एक्ट 2010 के अंतर्गत हॉस्पिटल, फिजियोथेरेपी, डे केयर सेंटर, ऑडियोलॉजी एवं स्पीच पैथोलॉजी (आयुर्वेद, योग, प्राकृतिक चिकित्सा) हेतु पंजीकृत। जारी दिनांक: 08/01/2026।",
      },
      {
        image: "/images/cert-ayush-up.jpg",
        badge: "पंजीकरण सं.: AYUSH-2026-000018",
        title: "आयुष क्लिनिकल एस्टैब्लिशमेंट पंजीकरण",
        authority: "उत्तर प्रदेश सरकार · आयुष विभाग (आयुर्वेद), क्षेत्रीय आयुर्वेद व यूनानी कार्यालय, रायबरेली",
        detail:
          "IPD एवं OPD अस्पताल सेवा (49 बेड) हेतु पंजीकृत · प्रभारी चिकित्सक: डॉ. अजय मौर्य (BAMS)। वैधता: 04/11/2026 से 04/11/2031 तक।",
      },
    ],
  },
};

export default function CertificatesSection() {
  const { lang } = useLanguage();
  const t = certsByLang[lang] || certsByLang.en;
  const [preview, setPreview] = useState(null);

  useEffect(() => {
    if (!preview) return;
    const onKey = (e) => {
      if (e.key === "Escape") setPreview(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [preview]);

  return (
    <section className="section certificates-section" aria-label={t.title}>
      <div className="container">
        <div className="section-heading split-heading">
          <div>
            <span className="section-tag">{t.tag}</span>
            <h2>{t.title}</h2>
          </div>
          <p>{t.desc}</p>
        </div>

        <div className="certificates-grid">
          {t.items.map((cert) => (
            <article className="cert-card" key={cert.badge}>
              <button
                type="button"
                className="cert-img-wrap"
                onClick={() => setPreview(cert)}
                aria-label={`${cert.title} — ${t.viewFull}`}
              >
                <Image
                  src={cert.image}
                  alt={cert.title}
                  fill
                  sizes="(max-width: 800px) 100vw, 48vw"
                />
                <span className="cert-zoom-pill">
                  <Expand size={14} /> {t.viewFull}
                </span>
              </button>
              <div className="cert-meta">
                <span className="cert-badge">
                  <ShieldCheck size={14} /> {cert.badge}
                </span>
                <h3>{cert.title}</h3>
                <p className="cert-authority">{cert.authority}</p>
                <p className="cert-detail">{cert.detail}</p>
              </div>
            </article>
          ))}
        </div>
      </div>

      {preview && (
        <div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={preview.title}
          onClick={() => setPreview(null)}
        >
          <div className="lightbox-dialog cert-lightbox-dialog" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="lightbox-close"
              aria-label="Close certificate"
              onClick={() => setPreview(null)}
            >
              <X size={20} />
            </button>
            <div className="lightbox-media cert-lightbox-media">
              <Image src={preview.image} alt={preview.title} fill sizes="95vw" priority />
            </div>
            <div className="lightbox-caption">
              <div>
                <strong>{preview.title}</strong>
                <p>{preview.authority}</p>
              </div>
              <span>{preview.badge}</span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

"use client";

import { Activity, AudioLines, Brain, Ear, Flower2, HeartPulse } from "lucide-react";
import PageHero from "@/components/PageHero";
import ServiceCard from "@/components/ServiceCard";
import CTA from "@/components/CTA";
import { useLanguage } from "@/components/LanguageProvider";

const servicesByLang = {
  en: {
    eyebrow: "Our services",
    heroTitle: "Connected care for body, mind and daily life.",
    heroText:
      "Explore a multidisciplinary mix of healthcare, rehabilitation, communication and holistic wellness services.",
    tag: "Care options",
    heading: "Find the support that fits your needs.",
    note: "Service availability may vary. Please call before visiting to confirm the appropriate practitioner and consultation time.",
    ctaLabel: "View Department",
    items: [
      {
        image: "/images/ayush-clinic.jpg",
        icon: Flower2,
        tag: "AYUSH Wing",
        title: "AYUSH Healthcare",
        text: "Traditional healthcare and holistic wellness approaches supporting prevention and balanced living.",
        href: "/ayush",
      },
      {
        image: "/images/ayurveda-consult.jpg",
        icon: HeartPulse,
        tag: "Ayurveda OPD",
        title: "Ayurvedic Consultation",
        text: "Consultation, treatment guidance, herbal approaches and lifestyle support based on availability.",
        href: "/services/ayurvedic-consultation",
      },
      {
        image: "/images/physiotherapy.jpg",
        icon: Activity,
        tag: "Rehabilitation",
        title: "Physiotherapy & Rehabilitation",
        text: "Pain management, mobility training, neurological and post-surgical rehabilitation support.",
        href: "/services/physiotherapy",
      },
      {
        image: "/images/audiology.jpg",
        icon: Ear,
        tag: "Hearing Care",
        title: "Audiology & Hearing Care",
        text: "Pure tone audiometry, hearing assessment, hearing-aid support, tinnitus and balance care.",
        href: "/services/audiology",
      },
      {
        image: "/images/child-care.jpg",
        icon: AudioLines,
        tag: "Speech Therapy",
        title: "Speech & Language Therapy",
        text: "Evaluation and therapy support for speech, language and communication development.",
        href: "/services/speech-therapy",
      },
      {
        image: "/images/counselling.jpg",
        icon: Brain,
        tag: "Mental Wellness",
        title: "Counselling & Mental Wellness",
        text: "Individual and family counselling, stress support, emotional wellness and lifestyle guidance.",
        href: "/services/counselling",
      },
    ],
  },
  hi: {
    eyebrow: "हमारी सेवाएँ",
    heroTitle: "शरीर, मन और दैनिक जीवन के लिए समन्वित देखभाल।",
    heroText:
      "चिकित्सा, पुनर्वास, संचार कौशल और समग्र स्वास्थ्य सेवाओं की विस्तृत जानकारी देखें।",
    tag: "चिकित्सा विकल्प",
    heading: "अपनी आवश्यकता के अनुसार विभाग चुनें।",
    note: "सेवाओं की उपलब्धता समय के अनुसार बदल सकती है। कृपया आने से पहले कॉल करके डॉक्टर व परामर्श समय की पुष्टि करें।",
    ctaLabel: "विभाग देखें",
    items: [
      {
        image: "/images/ayush-clinic.jpg",
        icon: Flower2,
        tag: "आयुष विंग",
        title: "आयुष स्वास्थ्य सेवा",
        text: "रोग निवारण और संतुलित जीवनशैली के लिए पारंपरिक चिकित्सा एवं समग्र स्वास्थ्य उपचार।",
        href: "/ayush",
      },
      {
        image: "/images/ayurveda-consult.jpg",
        icon: HeartPulse,
        tag: "आयुर्वेद OPD",
        title: "आयुर्वेदिक परामर्श",
        text: "उपलब्धता के आधार पर परामर्श, उपचार मार्गदर्शन, हर्बल औषधि और जीवनशैली सलाह।",
        href: "/services/ayurvedic-consultation",
      },
      {
        image: "/images/physiotherapy.jpg",
        icon: Activity,
        tag: "पुनर्वास",
        title: "फिजियोथेरेपी एवं पुनर्वास",
        text: "दर्द निवारण, गतिशीलता प्रशिक्षण, न्यूरोलॉजिकल और सर्जरी के बाद पुनर्वास सहायता।",
        href: "/services/physiotherapy",
      },
      {
        image: "/images/audiology.jpg",
        icon: Ear,
        tag: "श्रवण देखभाल",
        title: "ऑडियोलॉजी एवं श्रवण देखभाल",
        text: "प्योर टोन ऑडियोमेट्री, सुनने की जाँच, हियरिंग-एड सहायता, टिनिटस और संतुलन देखभाल।",
        href: "/services/audiology",
      },
      {
        image: "/images/child-care.jpg",
        icon: AudioLines,
        tag: "स्पीच थेरेपी",
        title: "स्पीच एवं लैंग्वेज थेरेपी",
        text: "बच्चों व बड़ों में वाक्, भाषा और संचार विकास के लिए मूल्यांकन एवं थेरेपी सहायता।",
        href: "/services/speech-therapy",
      },
      {
        image: "/images/counselling.jpg",
        icon: Brain,
        tag: "मानसिक स्वास्थ्य",
        title: "काउंसलिंग एवं मानसिक स्वास्थ्य",
        text: "व्यक्तिगत व पारिवारिक परामर्श, तनाव प्रबंधन, भावनात्मक स्वास्थ्य और जीवनशैली सलाह।",
        href: "/services/counselling",
      },
    ],
  },
};

export default function ServicesContent() {
  const { lang } = useLanguage();
  const t = servicesByLang[lang] || servicesByLang.en;

  return (
    <>
      <PageHero
        eyebrow={t.eyebrow}
        title={t.heroTitle}
        text={t.heroText}
        image="/images/physiotherapy.jpg"
      />
      <section className="section services-page">
        <div className="container">
          <div className="section-heading split-heading">
            <div>
              <span className="eyebrow">{t.tag}</span>
              <h2>{t.heading}</h2>
            </div>
            <p>{t.note}</p>
          </div>
          <div className="service-grid service-grid-two">
            {t.items.map((s) => (
              <ServiceCard key={s.href} {...s} ctaLabel={t.ctaLabel} />
            ))}
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
}

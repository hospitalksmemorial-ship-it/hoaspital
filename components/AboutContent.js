"use client";

import Image from "next/image";
import { Eye, Heart, HelpCircle, ShieldCheck, Sparkles, Target, TrendingUp } from "lucide-react";
import PageHero from "@/components/PageHero";
import CertificatesSection from "@/components/CertificatesSection";
import CTA from "@/components/CTA";
import { useLanguage } from "@/components/LanguageProvider";

const content = {
  en: {
    eyebrow: "About us",
    heroTitle: "Care built around people, not just conditions.",
    heroText:
      "Get to know our purpose, our values and the community-focused approach behind K.S. Memorial Hospital in Raebareli.",
    whoTag: "Who we are",
    whoTitle: "Healthcare with a wider view of well-being.",
    whoLead:
      "K.S. Memorial Hospital for Health and Rehab Science (AYUSH) is dedicated to accessible healthcare and rehabilitation services.",
    whoP1: "Located in Gram Pyarepur, Post Harchandpur, Tehsil Sadar, Raebareli, our hospital serves village and town families with compassion, honesty and patient-focused care.",
    whoP2: "We bring medical consultation, AYUSH (Ayurveda & Panchakarma), physiotherapy, speech therapy, audiology and counselling together under one roof so families do not have to travel far for recovery support.",
    missionLabel: "Our mission",
    missionTitle: "Accessible, ethical and quality care.",
    missionText:
      "To deliver healthcare and rehabilitation services that improve the overall health, comfort and quality of life of every individual.",
    visionLabel: "Our vision",
    visionTitle: "A trusted community institution.",
    visionText:
      "To be recognised for compassionate care, professional ethics and sustained community well-being in Raebareli and nearby areas.",
    valuesTag: "What guides us",
    valuesTitle: "Values you can feel in every interaction.",
    values: [
      { title: "Compassion & empathy", text: "Care begins by listening patiently, understanding family concerns and treating each person with warmth." },
      { title: "Safety & dignity", text: "We respect patient privacy, confidentiality and personal dignity at every step." },
      { title: "Professional ethics", text: "Honest healthcare guidance delivered responsibly without misleading claims." },
      { title: "Continuous improvement", text: "We keep strengthening our facilities, therapy equipment and patient experience." },
    ],
    faqTitle: "Common Questions About Our Hospital",
    faqs: [
      { q: "Where is K.S. Memorial Hospital located?", a: "Our hospital is located at Gram Pyarepur, Post Harchandpur, Tehsil Sadar, Raebareli, Uttar Pradesh - 229303." },
      { q: "Is the hospital open 24 hours?", a: "Yes, our hospital desk and helpline (+91 99711 12055) are active 24 hours a day, 7 days a week." },
      { q: "Which services are available here?", a: "General OPD consultation, AYUSH & Ayurveda (Panchakarma), Physiotherapy & Rehab, Audiology & Hearing Care, Speech Therapy and Counselling." },
      { q: "Do you treat both children and elderly patients?", a: "Yes, we care for all age groups — from children needing speech/hearing help to elders needing joint pain or paralysis rehab." },
    ],
  },
  hi: {
    eyebrow: "अस्पताल परिचय",
    heroTitle: "सिर्फ बीमारी का नहीं, पूरे इंसान की सेहत और सम्मान का ध्यान।",
    heroText:
      "रायबरेली स्थित के.एस. मेमोरियल हॉस्पिटल के उद्देश्य, मूल्यों और गाँव-समाज केंद्रित सेवा भावना को जानें।",
    whoTag: "हमारा परिचय",
    whoTitle: "स्वास्थ्य और पुनर्वास की एक भरोसेमंद पहल।",
    whoLead:
      "के.एस. मेमोरियल हॉस्पिटल फॉर हेल्थ एंड रिहैब साइंस (आयुष) सभी के लिए सुलभ स्वास्थ्य और पुनर्वास सेवाएँ प्रदान करने के लिए समर्पित है।",
    whoP1: "ग्राम प्यारेपुर, पोस्ट हरचंदपुर, तहसील सदर, रायबरेली में स्थित हमारा अस्पताल गाँव और आसपास के क्षेत्र के परिवारों को ईमानदार, संवेदनशील और किफायती देखभाल प्रदान करता है।",
    whoP2: "हमने एक ही छत के नीचे सामान्य OPD, आयुष व आयुर्वेद (पंचकर्म), फिजियोथेरेपी, स्पीच थेरेपी, ऑडियोलॉजी (कान की जाँच) और काउंसलिंग जैसी सुविधाएँ रखी हैं ताकि मरीजों को दूर न भटकना पड़े।",
    missionLabel: "हमारा उद्देश्य (मिशन)",
    missionTitle: "सुलभ, नैतिक और गुणवत्तापूर्ण देखभाल।",
    missionText:
      "ऐसी स्वास्थ्य और पुनर्वास सेवाएँ प्रदान करना जो हर व्यक्ति के जीवन को स्वस्थ, आरामदायक और बेहतर बनाएँ।",
    visionLabel: "हमारा लक्ष्य (विज़न)",
    visionTitle: "समाज का एक विश्वसनीय संस्थान।",
    visionText:
      "रायबरेली और आसपास के क्षेत्रों में संवेदनशील सेवा, पेशेवर ईमानदारी और जन-कल्याण के लिए पहचाना जाना।",
    valuesTag: "हमारे सिद्धांत",
    valuesTitle: "वे मूल्य जो हर मुलाकात में महसूस होते हैं।",
    values: [
      { title: "दया और अपनापन", text: "सही इलाज की शुरुआत मरीज़ की बात ध्यान से सुनने और परिवार की चिंता समझने से होती है।" },
      { title: "सुरक्षा और सम्मान", text: "हम हर मरीज़ की गोपनीयता, सुरक्षा और सम्मान का पूरा ध्यान रखते हैं।" },
      { title: "ईमानदार सलाह", text: "बिना किसी झूठे दावे के, मरीज़ की भलाई के लिए सही और जिम्मेदार मार्गदर्शन।" },
      { title: "निरंतर सुधार", text: "हम अपने अस्पताल की सुविधाओं, उपकरणों और सेवा गुणवत्ता को लगातार बेहतर बनाते रहते हैं।" },
    ],
    faqTitle: "अस्पताल के बारे में आम सवाल-जवाब",
    faqs: [
      { q: "के.एस. मेमोरियल हॉस्पिटल कहाँ स्थित है?", a: "हमारा अस्पताल ग्राम प्यारेपुर, पोस्ट हरचंदपुर, तहसील सदर, रायबरेली, उत्तर प्रदेश - 229303 में स्थित है।" },
      { q: "क्या अस्पताल 24 घंटे खुला रहता है?", a: "जी हाँ, हमारा अस्पताल सहायता डेस्क और हेल्पलाइन (+91 99711 12055) सप्ताह के सातों दिन 24 घंटे सक्रिय रहते हैं।" },
      { q: "यहाँ कौन-कौन सी सुविधाएँ उपलब्ध हैं?", a: "सामान्य OPD परामर्श, आयुष एवं आयुर्वेद (पंचकर्म), फिजियोथेरेपी, ऑडियोलॉजी (कान जाँच), स्पीच थेरेपी और काउंसलिंग।" },
      { q: "क्या यहाँ बच्चों और बुजुर्गों दोनों का इलाज होता है?", a: "जी हाँ, छोटे बच्चों से लेकर बुजुर्गों तक हर उम्र के लोगों की देखभाल की जाती है।" },
    ],
  },
};

const valueIcons = [Heart, ShieldCheck, Sparkles, TrendingUp];

export default function AboutContent() {
  const { lang } = useLanguage();
  const t = content[lang] || content.en;

  return (
    <>
      <PageHero
        eyebrow={t.eyebrow}
        title={t.heroTitle}
        text={t.heroText}
        image="/images/doctor-consultation.jpg"
      />
      <section className="section">
        <div className="container intro-grid reverse-mobile">
          <div className="section-copy">
            <span className="section-tag">{t.whoTag}</span>
            <h2>{t.whoTitle}</h2>
            <p className="lead">{t.whoLead}</p>
            <p>{t.whoP1}</p>
            <p>{t.whoP2}</p>
          </div>
          <div className="about-photo">
            <Image
              src="/images/consultation-family.jpg"
              alt="Family consultation at K.S. Memorial Hospital"
              fill
              sizes="(max-width: 800px) 100vw, 45vw"
            />
          </div>
        </div>
      </section>

      <section className="section purpose-section">
        <div className="container purpose-grid">
          <article>
            <span><Target size={22} /></span>
            <small>{t.missionLabel}</small>
            <h2>{t.missionTitle}</h2>
            <p>{t.missionText}</p>
          </article>
          <article>
            <span><Eye size={22} /></span>
            <small>{t.visionLabel}</small>
            <h2>{t.visionTitle}</h2>
            <p>{t.visionText}</p>
          </article>
        </div>
      </section>

      <section className="section values-section">
        <div className="container">
          <div className="section-heading centered">
            <span className="section-tag">{t.valuesTag}</span>
            <h2>{t.valuesTitle}</h2>
          </div>
          <div className="value-grid">
            {t.values.map((v, idx) => {
              const Icon = valueIcons[idx];
              return (
                <article key={v.title}>
                  <Icon size={24} />
                  <h3>{v.title}</h3>
                  <p>{v.text}</p>
                </article>
              );
            })}
          </div>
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

      <CertificatesSection />

      <CTA />
    </>
  );
}

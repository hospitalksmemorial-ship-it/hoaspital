"use client";

import { ArrowUpRight, Clock3, HelpCircle, Mail, MapPin, Phone, Route } from "lucide-react";
import PageHero from "@/components/PageHero";
import AppointmentForm from "@/components/AppointmentForm";
import { useLanguage } from "@/components/LanguageProvider";

const content = {
  en: {
    eyebrow: "Contact us",
    heroTitle: "Reach our hospital team anytime.",
    heroText:
      "Contact us for appointments, OPD timings, rehabilitation services and general enquiries.",
    visitTag: "Visit or call",
    visitTitle: "We are here 24 hours a day.",
    visitLead: "For consultation and specialist availability, please call before arriving.",
    phoneLabel: "Phone",
    phoneHint: "Tap to call",
    emailLabel: "Email",
    emailHint: "Send an enquiry",
    hoursLabel: "Working hours",
    hoursValue: "24 hours · 7 days",
    hoursHint: "Hospital availability",
    locLabel: "Location",
    locValue: "Pyarepur, Raebareli",
    locHint: "Open directions",
    mapBtn: "Open in Google Maps",
    addressFull:
      "Gram Pyarepur, Post Harchandpur, Tehsil Sadar, Raebareli, Uttar Pradesh - 229303, India",
    appTag: "Appointment request",
    appTitle: "Tell us how we can help.",
    appDesc:
      "Share your details and preferred service. For an urgent need or immediate confirmation, please call the hospital directly.",
    faster: "Need a faster response?",
    callPrefix: "Call",
    faqTitle: "Contact & Appointment Questions",
    faqs: [
      { q: "How fast will I get a reply on WhatsApp?", a: "Our hospital desk checks WhatsApp requests regularly. For immediate confirmation, please call +91 99711 12055 directly." },
      { q: "How do I reach the hospital from Raebareli or Harchandpur?", a: "The hospital is situated in Gram Pyarepur, Post Harchandpur, Tehsil Sadar, Raebareli (229303). You can tap 'Open in Google Maps' above for the exact route." },
      { q: "Can I book an appointment for my parents or children?", a: "Yes, just enter the patient's name, your mobile number and select the department in the form above." },
      { q: "Is there any fee for calling the helpline?", a: "No, calling our hospital helpline (+91 99711 12055) for OPD timing or directions is completely free." },
    ],
  },
  hi: {
    eyebrow: "संपर्क करें",
    heroTitle: "हमारी अस्पताल टीम से कभी भी संपर्क करें।",
    heroText:
      "OPD अपॉइंटमेंट, डॉक्टर के समय, पुनर्वास सेवाओं और सामान्य जानकारी के लिए संपर्क करें।",
    visitTag: "मिलें या कॉल करें",
    visitTitle: "हम 24 घंटे सेवा में उपलब्ध हैं।",
    visitLead: "डॉक्टर की उपलब्धता जानने के लिए आने से पहले कृपया एक बार कॉल जरूर करें।",
    phoneLabel: "हेल्पलाइन फोन",
    phoneHint: "कॉल करने के लिए दबाएँ",
    emailLabel: "ईमेल",
    emailHint: "संदेश भेजें",
    hoursLabel: "खुलने का समय",
    hoursValue: "24 घंटे · सातों दिन",
    hoursHint: "अस्पताल सहायता उपलब्ध",
    locLabel: "स्थान",
    locValue: "प्यारेपुर, रायबरेली",
    locHint: "गूगल मैप पर रास्ता देखें",
    mapBtn: "Google Maps में खोलें",
    addressFull:
      "ग्राम प्यारेपुर, पोस्ट हरचंदपुर, तहसील सदर, रायबरेली, उत्तर प्रदेश - 229303, भारत",
    appTag: "अपॉइंटमेंट अनुरोध",
    appTitle: "बताएँ हम आपकी क्या मदद कर सकते हैं।",
    appDesc:
      "अपना नाम, मोबाइल नंबर और विभाग चुनें। तुरंत जानकारी या इमरजेंसी के लिए कृपया सीधे फोन पर बात करें।",
    faster: "तुरंत जवाब चाहिए?",
    callPrefix: "कॉल करें",
    faqTitle: "संपर्क एवं अपॉइंटमेंट से जुड़े सवाल",
    faqs: [
      { q: "व्हाट्सऐप पर अपॉइंटमेंट भेजने के बाद कितनी देर में जवाब मिलता है?", a: "हमारा डेस्क नियमित रूप से व्हाट्सऐप देखता है। तुरंत समय कन्फर्म करने के लिए कृपया +91 99711 12055 पर कॉल करें।" },
      { q: "रायबरेली या हरचंदपुर से अस्पताल कैसे पहुँचा जाए?", a: "अस्पताल ग्राम प्यारेपुर, पोस्ट हरचंदपुर, तहसील सदर, रायबरेली (229303) में स्थित है। सही रास्ते के लिए ऊपर 'Google Maps में खोलें' बटन दबाएँ।" },
      { q: "क्या मैं अपने माता-पिता या बच्चे के लिए फॉर्म भर सकता हूँ?", a: "जी हाँ, फॉर्म में मरीज़ का नाम, अपना मोबाइल नंबर और संबंधित विभाग चुनकर भेज दें।" },
      { q: "क्या हेल्पलाइन पर समय पूछने का कोई शुल्क लगता है?", a: "बिल्कुल नहीं, +91 99711 12055 पर कॉल करके OPD समय या रास्ता पूछना पूरी तरह निशुल्क है।" },
    ],
  },
};

export default function ContactContent() {
  const { lang } = useLanguage();
  const t = content[lang] || content.en;

  return (
    <>
      <PageHero
        eyebrow={t.eyebrow}
        title={t.heroTitle}
        text={t.heroText}
        image="/images/hospital-hero-hd.jpg"
      />

      <section className="section contact-section">
        <div className="container contact-grid">
          <div>
            <span className="section-tag">{t.visitTag}</span>
            <h2>{t.visitTitle}</h2>
            <p className="lead">{t.visitLead}</p>
            <div className="contact-cards">
              <a href="tel:+919971112055">
                <span>
                  <Phone size={20} />
                </span>
                <div>
                  <small>{t.phoneLabel}</small>
                  <b className="nowrap-num">+91 99711 12055</b>
                  <em>{t.phoneHint}</em>
                </div>
              </a>
              <a href="mailto:ksmemorialhospitaltrust@gmail.com">
                <span>
                  <Mail size={20} />
                </span>
                <div>
                  <small>{t.emailLabel}</small>
                  <b>ksmemorialhospitaltrust@gmail.com</b>
                  <em>{t.emailHint}</em>
                </div>
              </a>
              <div>
                <span>
                  <Clock3 size={20} />
                </span>
                <div>
                  <small>{t.hoursLabel}</small>
                  <b>{t.hoursValue}</b>
                  <em>{t.hoursHint}</em>
                </div>
              </div>
              <a
                href="https://maps.google.com/?q=Gram+Pyarepur+Post+Harchandpur+Raebareli+229303"
                target="_blank"
                rel="noreferrer"
              >
                <span>
                  <Route size={20} />
                </span>
                <div>
                  <small>{t.locLabel}</small>
                  <b>{t.locValue}</b>
                  <em>{t.locHint}</em>
                </div>
              </a>
            </div>
          </div>

          <div className="map-card">
            <div className="map-art">
              <MapPin size={26} />
              <span>K.S. Memorial Hospital</span>
              <small>Gram Pyarepur · Harchandpur · Raebareli</small>
              <a
                className="btn btn-white map-btn"
                href="https://maps.google.com/?q=Gram+Pyarepur+Post+Harchandpur+Raebareli+229303"
                target="_blank"
                rel="noreferrer"
              >
                {t.mapBtn} <ArrowUpRight size={16} />
              </a>
            </div>
            <div className="map-address">
              <MapPin size={20} />
              <p>{t.addressFull}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section appointment-section" id="appointment">
        <div className="container appointment-grid">
          <div>
            <span className="section-tag">{t.appTag}</span>
            <h2>{t.appTitle}</h2>
            <p>{t.appDesc}</p>
            <div className="callout">
              <Phone size={20} />
              <span>
                <small>{t.faster}</small>
                <a href="tel:+919971112055" className="nowrap-num">
                  {t.callPrefix} +91 99711 12055
                </a>
              </span>
            </div>
          </div>
          <AppointmentForm />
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
    </>
  );
}

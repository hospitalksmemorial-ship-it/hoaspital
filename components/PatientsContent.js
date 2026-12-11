"use client";

import { ClipboardList, FileText, HeartHandshake, HelpCircle, IdCard, PhoneCall, ShieldCheck, Stethoscope } from "lucide-react";
import PageHero from "@/components/PageHero";
import CTA from "@/components/CTA";
import { useLanguage } from "@/components/LanguageProvider";

const content = {
  en: {
    eyebrow: "Patient corner",
    heroTitle: "A little preparation makes your hospital visit smooth.",
    heroText: "Simple, helpful instructions for patients and families visiting K.S. Memorial Hospital.",
    tag: "Before your visit",
    heading: "Four simple steps to be prepared.",
    sub: "Our hospital helpdesk (+91 99711 12055) guides you with appointments, OPD timings and department directions.",
    steps: [
      { title: "Confirm OPD Timing", text: "Call +91 99711 12055 before coming so you know the exact doctor and department schedule." },
      { title: "Bring Old Reports & Medicines", text: "Carry previous prescriptions, X-rays, blood reports and current medicine strips." },
      { title: "Carry Basic ID", text: "Bring Aadhaar or a basic ID card if required for registration records." },
      { title: "Follow Doctor's Advice", text: "Ask all your doubts clearly and follow the prescribed diet, exercises or medicines." },
    ],
    promiseTag: "Our patient promise",
    promiseTitle: "Respect, privacy and dignity at every step.",
    promiseDesc:
      "Every patient deserves respectful attention and clear medical explanation in simple words. We protect patient confidentiality and keep the hospital clean and welcoming.",
    promisePoints: ["Confidential & private care", "Respectful attention for elders & women", "Clear, simple visit guidance"],
    faqTitle: "Patient Helpdesk Questions",
    faqs: [
      { q: "Do I need an online booking before coming?", a: "You can either walk in or book on WhatsApp / phone (+91 99711 12055). Calling ahead saves your waiting time." },
      { q: "Can a family member stay with an elderly or child patient?", a: "Yes, one or two family attendants are welcome to sit with the patient during consultation and therapy." },
      { q: "What if I forget my old medical paper?", a: "If possible, click a clear photo of your old prescription on your phone and bring it along." },
      { q: "Is wheelchair / ramp access available?", a: "Yes, our main hospital entrance has a ramp for elders and patients with walking difficulty." },
      { q: "Who can I call for urgent help or directions?", a: "Call our 24×7 helpline at +91 99711 12055 anytime." },
    ],
  },
  hi: {
    eyebrow: "रोगी सहायता (Patient Corner)",
    heroTitle: "थोड़ी सी तैयारी से आपका अस्पताल आना बहुत आसान हो जाता है।",
    heroText: "के.एस. मेमोरियल हॉस्पिटल आने वाले मरीज़ों और उनके परिवारों के लिए सरल निर्देश।",
    tag: "अस्पताल आने से पहले",
    heading: "आने से पहले इन 4 आसान बातों का ध्यान रखें।",
    sub: "हमारा अस्पताल हेल्पडेस्क (+91 99711 12055) आपको अपॉइंटमेंट, OPD समय और विभाग की सही जानकारी देता है।",
    steps: [
      { title: "OPD समय की पुष्टि करें", text: "आने से पहले +91 99711 12055 पर कॉल करके अपने विभाग व डॉक्टर का समय जान लें।" },
      { title: "पुरानी रिपोर्ट और दवा लाएँ", text: "पुराने डॉक्टर का पर्चा, एक्स-रे, खून की जाँच और अभी चल रही दवाओं के पत्ते साथ लाएँ।" },
      { title: "पहचान पत्र साथ रखें", text: "पंजीकरण के लिए आधार कार्ड या कोई सामान्य पहचान पत्र साथ रखें।" },
      { title: "डॉक्टर की सलाह मानें", text: "अपनी सारी बात खुलकर पूछें और बताई गई दवा, परहेज या कसरत का सही पालन करें।" },
    ],
    promiseTag: "मरीज़ों के लिए हमारा वादा",
    promiseTitle: "हर कदम पर सम्मान, गोपनीयता और अपनापन।",
    promiseDesc:
      "हर मरीज़ को सम्मानजनक व्यवहार और आसान भाषा में पूरी जानकारी पाने का हक है। हम मरीज़ की गोपनीयता की रक्षा करते हैं और अस्पताल को स्वच्छ रखते हैं।",
    promisePoints: ["गोपनीय और सुरक्षित देखभाल", "बुजुर्गों व महिलाओं का पूरा सम्मान", "आसान शब्दों में सही मार्गदर्शन"],
    faqTitle: "मरीज़ों द्वारा पूछे जाने वाले आम सवाल",
    faqs: [
      { q: "क्या आने से पहले ऑनलाइन बुकिंग करना जरूरी है?", a: "आप सीधे भी आ सकते हैं या फोन (+91 99711 12055) / व्हाट्सऐप से समय ले सकते हैं। पहले कॉल करने से इंतजार कम होता है।" },
      { q: "क्या बुजुर्ग या बच्चे के साथ परिवार का सदस्य अंदर जा सकता है?", a: "जी हाँ, परामर्श और थेरेपी के समय परिवार का सदस्य साथ रह सकता है।" },
      { q: "अगर पुराना पर्चा घर पर छूट जाए तो क्या करें?", a: "कोशिश करें कि पुराने पर्चे या रिपोर्ट की साफ फोटो अपने मोबाइल में रखकर लाएँ।" },
      { q: "क्या बुजुर्गों के चलने के लिए रैंप की सुविधा है?", a: "जी हाँ, अस्पताल के मुख्य प्रवेश द्वार पर व्हीलचेयर और बुजुर्गों के लिए रैंप बना हुआ है।" },
      { q: "रास्ते या तुरंत मदद के लिए किस नंबर पर कॉल करें?", a: "किसी भी समय हमारी 24×7 हेल्पलाइन +91 99711 12055 पर कॉल करें।" },
    ],
  },
};

const stepIcons = [PhoneCall, FileText, IdCard, Stethoscope];
const promiseIcons = [ShieldCheck, HeartHandshake, ClipboardList];

export default function PatientsContent() {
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
        <div className="container">
          <div className="section-heading centered">
            <span className="section-tag">{t.tag}</span>
            <h2>{t.heading}</h2>
            <p>{t.sub}</p>
          </div>
          <div className="patient-steps">
            {t.steps.map((s, i) => {
              const Icon = stepIcons[i];
              return (
                <article key={s.title}>
                  <span className="step-index">0{i + 1}</span>
                  <Icon size={24} />
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section patient-promise">
        <div className="container promise-panel">
          <div>
            <span className="section-tag eyebrow-light">{t.promiseTag}</span>
            <h2>{t.promiseTitle}</h2>
            <p>{t.promiseDesc}</p>
          </div>
          <div className="promise-points">
            {t.promisePoints.map((pt, idx) => {
              const Icon = promiseIcons[idx];
              return (
                <span key={pt}>
                  <Icon size={20} /> {pt}
                </span>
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

      <CTA />
    </>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { Activity, ArrowUpRight, AudioLines, Brain, Ear, Flower2, HeartPulse } from "lucide-react";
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
    ayushListTag: "AYUSH & Wellness Services Offered",
    ayushListHeading: "12 Specialised Services — Tap Any Service for Full Details",
    ayushListNote:
      "Click on any service below to open its full detail page with symptoms, treatment steps, home-care tips and FAQs.",
    ayushOffered: [
      {
        num: "01",
        title: "Ayurvedic Consultation & Treatment",
        desc: "Root-cause OPD check-up, pulse evaluation and personalised herbal care.",
        image: "/images/ayurveda-consult.jpg",
        href: "/services/ayurvedic-consultation",
      },
      {
        num: "02",
        title: "Panchakarma Therapy",
        desc: "Deep body cleansing and relaxation therapies for stiffness and fatigue.",
        image: "/images/panchakarma.jpg",
        href: "/services/panchakarma-therapy",
      },
      {
        num: "03",
        title: "Abhyanga (Ayurvedic Oil Massage)",
        desc: "Warm medicated oil massage to soothe joint pain and tired muscles.",
        image: "/images/ayush-clinic.jpg",
        href: "/services/abhyanga-massage",
      },
      {
        num: "04",
        title: "Shirodhara Therapy",
        desc: "Gentle warm oil stream on forehead for stress, migraine and better sleep.",
        image: "/images/panchakarma.jpg",
        href: "/services/shirodhara-therapy",
      },
      {
        num: "05",
        title: "Herbal Medicine & Treatment",
        desc: "Doctor-prescribed churna, vati, kadha and classical herbal remedies.",
        image: "/images/herbal-medicine.jpg",
        href: "/services/herbal-medicine",
      },
      {
        num: "06",
        title: "Lifestyle & Dietary Consultation",
        desc: "Simple home-food diet plans for sugar, BP, digestion and daily energy.",
        image: "/images/lifestyle-guidance.jpg",
        href: "/services/lifestyle-dietary-consultation",
      },
      {
        num: "07",
        title: "Stress & Sleep Management",
        desc: "Calming counselling, routine habits and relaxation for peaceful sleep.",
        image: "/images/counselling.jpg",
        href: "/services/stress-sleep-management",
      },
      {
        num: "08",
        title: "Joint Pain & Arthritis Management",
        desc: "Combined Ayurveda & physiotherapy care for knees, back and arthritis.",
        image: "/images/physiotherapy.jpg",
        href: "/services/joint-pain-arthritis",
      },
      {
        num: "09",
        title: "Digestive Health Management",
        desc: "Natural relief for gas, acidity, chronic constipation and piles.",
        image: "/images/doctor-consultation.jpg",
        href: "/services/digestive-health",
      },
      {
        num: "10",
        title: "Immunity & General Wellness Guidance",
        desc: "Seasonal protection and natural strength for children, adults and elders.",
        image: "/images/consultation-family.jpg",
        href: "/services/immunity-wellness",
      },
      {
        num: "11",
        title: "Skin & Hair Care",
        desc: "Ayurvedic blood & digestion-based care for itching, rashes and hair fall.",
        image: "/images/herbal-medicine.jpg",
        href: "/services/skin-hair-care",
      },
      {
        num: "12",
        title: "Preventive Healthcare & Natural Wellness",
        desc: "Routine health check-ins and natural living guidance for families.",
        image: "/images/waiting-area.jpg",
        href: "/services/preventive-healthcare",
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
    ayushListTag: "उपलब्ध आयुष एवं स्वास्थ्य सेवाएँ",
    ayushListHeading: "12 विशेष सेवाएँ — पूरी जानकारी के लिए किसी भी सेवा पर क्लिक करें",
    ayushListNote:
      "किसी भी सेवा पर क्लिक करने पर उसका पूरा पेज खुलेगा जिसमें लक्षण, इलाज की प्रक्रिया, घरेलू सलाह और सवाल-जवाब मिलेंगे।",
    ayushOffered: [
      {
        num: "01",
        title: "आयुर्वेदिक परामर्श एवं उपचार",
        desc: "बीमारी की जड़ पहचानकर नाड़ी जाँच और हर्बल दवा की सलाह।",
        image: "/images/ayurveda-consult.jpg",
        href: "/services/ayurvedic-consultation",
      },
      {
        num: "02",
        title: "पंचकर्म चिकित्सा",
        desc: "शरीर की शुद्धि, जोड़ों की जकड़न और थकान मिटाने वाली थेरेपी।",
        image: "/images/panchakarma.jpg",
        href: "/services/panchakarma-therapy",
      },
      {
        num: "03",
        title: "अभ्यंग (आयुर्वेदिक तेल मालिश)",
        desc: "जोड़ों और मांसपेशियों के दर्द के लिए गुनगुने औषधीय तेल की मालिश।",
        image: "/images/ayush-clinic.jpg",
        href: "/services/abhyanga-massage",
      },
      {
        num: "04",
        title: "शिरोधारा चिकित्सा",
        desc: "तनाव, सिरदर्द और अच्छी नींद के लिए माथे पर गुनगुने तेल की धारा।",
        image: "/images/panchakarma.jpg",
        href: "/services/shirodhara-therapy",
      },
      {
        num: "05",
        title: "हर्बल औषधि एवं उपचार",
        desc: "डॉक्टर की सलाह से चूर्ण, वटी, काढ़ा और प्राकृतिक जड़ी-बूटी दवाएँ।",
        image: "/images/herbal-medicine.jpg",
        href: "/services/herbal-medicine",
      },
      {
        num: "06",
        title: "जीवनशैली एवं आहार परामर्श",
        desc: "शुगर, बीपी और पाचन के लिए घर के सामान्य भोजन का डाइट चार्ट।",
        image: "/images/lifestyle-guidance.jpg",
        href: "/services/lifestyle-dietary-consultation",
      },
      {
        num: "07",
        title: "तनाव एवं अनिद्रा प्रबंधन",
        desc: "मानसिक शांति, चिंता कम करने और गहरी नींद के लिए परामर्श।",
        image: "/images/counselling.jpg",
        href: "/services/stress-sleep-management",
      },
      {
        num: "08",
        title: "जोड़ों का दर्द एवं गठिया प्रबंधन",
        desc: "घुटने, कमर और गठिया दर्द में आयुष व फिजियोथेरेपी का संयुक्त लाभ।",
        image: "/images/physiotherapy.jpg",
        href: "/services/joint-pain-arthritis",
      },
      {
        num: "09",
        title: "पाचन स्वास्थ्य प्रबंधन",
        desc: "गैस, एसिडिटी, पुरानी कब्ज और बवासीर में प्राकृतिक व स्थायी राहत।",
        image: "/images/doctor-consultation.jpg",
        href: "/services/digestive-health",
      },
      {
        num: "10",
        title: "इम्युनिटी एवं सामान्य स्वास्थ्य सलाह",
        desc: "बच्चों, बड़ों व बुजुर्गों में ताकत और मौसमी बीमारी से बचाव।",
        image: "/images/consultation-family.jpg",
        href: "/services/immunity-wellness",
      },
      {
        num: "11",
        title: "त्वचा एवं बालों की देखभाल",
        desc: "दाद-खुजली, एलर्जी, मुहाँसे और बाल झड़ने का आयुर्वेदिक इलाज।",
        image: "/images/herbal-medicine.jpg",
        href: "/services/skin-hair-care",
      },
      {
        num: "12",
        title: "निवारक स्वास्थ्य एवं प्राकृतिक कल्याण",
        desc: "बीमारी से पहले बचाव के लिए नियमित स्वास्थ्य जाँच और दिनचर्या सलाह।",
        image: "/images/waiting-area.jpg",
        href: "/services/preventive-healthcare",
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

      <section className="section offered-services-section">
        <div className="container">
          <div className="section-heading split-heading">
            <div>
              <span className="section-tag">{t.ayushListTag}</span>
              <h2>{t.ayushListHeading}</h2>
            </div>
            <p>{t.ayushListNote}</p>
          </div>

          <div className="offered-grid">
            {t.ayushOffered.map((item) => (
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
                    {t.ctaLabel} <ArrowUpRight size={15} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}

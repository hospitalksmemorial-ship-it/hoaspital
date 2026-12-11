"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CalendarCheck, Check, Flower2, HelpCircle, Leaf, PhoneCall, Salad, Sparkles, SunMedium } from "lucide-react";
import PageHero from "@/components/PageHero";
import CTA from "@/components/CTA";
import { useLanguage } from "@/components/LanguageProvider";

const content = {
  en: {
    eyebrow: "AYUSH healthcare",
    heroTitle: "Traditional AYUSH healthcare & natural wellness.",
    heroText:
      "Simple, trustworthy Ayurveda, Panchakarma and lifestyle care for families in Raebareli.",
    chipTitle: "Natural wellness",
    chipSub: "With qualified guidance",
    tag: "Understanding AYUSH",
    heading: "A broader, natural view of health and prevention.",
    lead: "AYUSH stands for Ayurveda, Yoga & Naturopathy, Unani, Siddha, Sowa-Rigpa and Homoeopathy — India's traditional systems of natural healing.",
    body: "At K.S. Memorial Hospital, our goal is to make authentic AYUSH care easy to understand and accessible for village and town families. Every medicine or therapy is advised only after proper OPD evaluation.",
    icons: ["Holistic approach", "Preventive focus", "Simple diet & balance"],
    bookBtn: "Book AYUSH OPD",
    listTag: "Ayurveda & Panchakarma",
    listTitle: "Available treatments and wellness support.",
    listDesc: "Please call +91 99711 12055 before visiting to confirm practitioner availability.",
    ctaLabel: "View Details",
    ayushListTag: "12 Services Offered Under AYUSH",
    ayushListHeading: "Explore All 12 AYUSH & Wellness Services",
    ayushListNote:
      "Click on any service card below to open its full detail page with symptoms, 4-step treatment process, home-care tips and FAQs.",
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
        image: "/images/abhyanga-massage.jpg",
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
        desc: "Calming Ayurvedic therapies, Shirodhara and routine habits for peaceful sleep.",
        image: "/images/stress-sleep-care.jpg",
        href: "/services/stress-sleep-management",
      },
      {
        num: "08",
        title: "Joint Pain & Arthritis Management",
        desc: "Ayurvedic oil massage, herbal steam and joint care for knees, back and arthritis.",
        image: "/images/joint-pain-ayush.jpg",
        href: "/services/joint-pain-arthritis",
      },
      {
        num: "09",
        title: "Digestive Health Management",
        desc: "Natural Ayurvedic relief for gas, acidity, chronic constipation and piles.",
        image: "/images/digestive-health-ayush.jpg",
        href: "/services/digestive-health",
      },
      {
        num: "10",
        title: "Immunity & General Wellness Guidance",
        desc: "Seasonal Ayurvedic protection and natural strength for children, adults and elders.",
        image: "/images/immunity-wellness-ayush.jpg",
        href: "/services/immunity-wellness",
      },
      {
        num: "11",
        title: "Skin & Hair Care",
        desc: "Ayurvedic blood & digestion-based care for itching, rashes and hair fall.",
        image: "/images/skin-hair-care.jpg",
        href: "/services/skin-hair-care",
      },
      {
        num: "12",
        title: "Preventive Healthcare & Natural Wellness",
        desc: "Routine Ayurvedic health check-ins and natural living guidance for families.",
        image: "/images/preventive-healthcare.jpg",
        href: "/services/preventive-healthcare",
      },
    ],
    treatments: [
      "Ayurvedic OPD consultation & pulse check",
      "Panchakarma detox & rejuvenation therapy",
      "Abhyanga (full-body Ayurvedic oil massage)",
      "Shirodhara (warm oil stream for stress & sleep)",
      "Swedana (herbal steam for joint stiffness)",
      "Herbal medicine, churna, vati & kadha",
      "Joint pain, knee & arthritis (gathiya) care",
      "Gas, acidity, constipation & digestion care",
      "Piles & chronic stomach relief guidance",
      "Stress, headache & sleep management",
      "Skin, allergy & hair wellness care",
      "Seasonal cough, cold & immunity support",
      "Daily routine & diet (Dinacharya) guidance",
      "Preventive wellness for senior citizens",
    ],
    visualTitle: "Wellness, thoughtfully guided",
    visualSub: "Individual recommendations depend on OPD consultation.",
    faqTitle: "Common Questions About AYUSH",
    faqs: [
      { q: "What is Panchakarma?", a: "Panchakarma is a set of gentle Ayurvedic therapies like oil massage (Abhyanga), steam (Swedana) and Shirodhara that help relieve stiffness, pain and stress." },
      { q: "Can I take Ayurvedic care alongside my BP or sugar medicine?", a: "Yes, just show your current medicine slip to our doctor so they can plan safe, compatible support." },
      { q: "Is AYUSH useful for knee pain and backache?", a: "Yes, Ayurvedic medicines combined with oil massage/steam give good relief in joint stiffness and vata pain." },
      { q: "Do I need to call before coming for Panchakarma?", a: "Yes, calling +91 99711 12055 ensures the therapy room and practitioner are ready for you." },
      { q: "Are elderly people and women comfortably treated here?", a: "Yes, we ensure privacy, comfort and respectful care for every patient." },
    ],
  },
  hi: {
    eyebrow: "आयुष स्वास्थ्य सेवा",
    heroTitle: "पारंपरिक आयुष चिकित्सा और प्राकृतिक स्वास्थ्य देखभाल।",
    heroText:
      "रायबरेली के परिवारों के लिए सरल और भरोसेमंद आयुर्वेद, पंचकर्म और सही जीवनशैली सलाह।",
    chipTitle: "प्राकृतिक स्वास्थ्य",
    chipSub: "योग्य चिकित्सकों के मार्गदर्शन में",
    tag: "आयुष को समझें",
    heading: "बीमारी से बचाव और जड़ से सुधार का प्राकृतिक तरीका।",
    lead: "आयुष (AYUSH) में आयुर्वेद, योग एवं प्राकृतिक चिकित्सा, यूनानी, सिद्ध, सोवा-रिग्पा और होम्योपैथी जैसी भारत की पारंपरिक चिकित्सा पद्धतियाँ शामिल हैं।",
    body: "के.एस. मेमोरियल हॉस्पिटल में हमारा उद्देश्य गाँव और शहर के परिवारों को आसान शब्दों में सही आयुष इलाज उपलब्ध कराना है। हर दवा और थेरेपी डॉक्टर की पूरी जाँच के बाद ही दी जाती है।",
    icons: ["समग्र देखभाल", "रोग से बचाव पर ध्यान", "आसान आहार व दिनचर्या"],
    bookBtn: "आयुष OPD बुक करें",
    listTag: "आयुर्वेद एवं पंचकर्म",
    listTitle: "उपलब्ध उपचार और स्वास्थ्य सेवाएँ।",
    listDesc: "चिकित्सक की उपलब्धता जानने के लिए आने से पहले +91 99711 12055 पर कॉल जरूर करें।",
    ctaLabel: "पूरी जानकारी देखें",
    ayushListTag: "आयुष के अंतर्गत 12 प्रमुख सेवाएँ",
    ayushListHeading: "सभी 12 आयुष एवं स्वास्थ्य सेवाएँ — पूरी जानकारी के लिए क्लिक करें",
    ayushListNote:
      "किसी भी सेवा कार्ड पर क्लिक करने पर उसका पूरा पेज खुलेगा जिसमें लक्षण, इलाज की प्रक्रिया, घरेलू सलाह और सवाल-जवाब मिलेंगे।",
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
        image: "/images/abhyanga-massage.jpg",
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
        desc: "मानसिक शांति, शिरोधारा और गहरी नींद के लिए आयुर्वेदिक परामर्श।",
        image: "/images/stress-sleep-care.jpg",
        href: "/services/stress-sleep-management",
      },
      {
        num: "08",
        title: "जोड़ों का दर्द एवं गठिया प्रबंधन",
        desc: "घुटने, कमर और गठिया दर्द में आयुर्वेदिक तेल मालिश व औषधि लाभ।",
        image: "/images/joint-pain-ayush.jpg",
        href: "/services/joint-pain-arthritis",
      },
      {
        num: "09",
        title: "पाचन स्वास्थ्य प्रबंधन",
        desc: "गैस, एसिडिटी, पुरानी कब्ज और बवासीर में प्राकृतिक व स्थायी राहत।",
        image: "/images/digestive-health-ayush.jpg",
        href: "/services/digestive-health",
      },
      {
        num: "10",
        title: "इम्युनिटी एवं सामान्य स्वास्थ्य सलाह",
        desc: "बच्चों, बड़ों व बुजुर्गों में ताकत और मौसमी बीमारी से बचाव।",
        image: "/images/immunity-wellness-ayush.jpg",
        href: "/services/immunity-wellness",
      },
      {
        num: "11",
        title: "त्वचा एवं बालों की देखभाल",
        desc: "दाद-खुजली, एलर्जी, मुहाँसे और बाल झड़ने का आयुर्वेदिक इलाज।",
        image: "/images/skin-hair-care.jpg",
        href: "/services/skin-hair-care",
      },
      {
        num: "12",
        title: "निवारक स्वास्थ्य एवं प्राकृतिक कल्याण",
        desc: "बीमारी से पहले बचाव के लिए नियमित आयुष जाँच और दिनचर्या सलाह।",
        image: "/images/preventive-healthcare.jpg",
        href: "/services/preventive-healthcare",
      },
    ],
    treatments: [
      "आयुर्वेदिक OPD परामर्श और नाड़ी जाँच",
      "पंचकर्म शोधन एवं शरीर को ताकत देने की थेरेपी",
      "अभ्यंग (जोड़ों व शरीर की औषधीय तेल मालिश)",
      "शिरोधारा (तनाव, सिरदर्द और अच्छी नींद के लिए)",
      "स्वेदन (जोड़ों की जकड़न खोलने के लिए भाप)",
      "हर्बल दवाइयाँ, चूर्ण, वटी और काढ़ा",
      "घुटने का दर्द, कमर दर्द और गठिया (बाय) इलाज",
      "गैस, एसिडिटी, कब्ज और पाचन सुधार",
      "बवासीर और पुरानी पेट की तकलीफ में सलाह",
      "तनाव, थकान और अनिद्रा प्रबंधन",
      "त्वचा रोग, दाद-खुजली और बालों की देखभाल",
      "मौसमी खांसी-जुकाम और रोग प्रतिरोधक क्षमता",
      "दैनिक आहार और दिनचर्या का सरल मार्गदर्शन",
      "बुजुर्गों की सेहत व ताकत के लिए देखभाल",
    ],
    visualTitle: "सही सलाह के साथ प्राकृतिक उपचार",
    visualSub: "मरीज़ की स्थिति देखकर ही उचित थेरेपी तय की जाती है।",
    faqTitle: "आयुष विभाग से जुड़े आम सवाल-जवाब",
    faqs: [
      { q: "पंचकर्म क्या होता है?", a: "पंचकर्म में तेल मालिश (अभ्यंग), हर्बल भाप (स्वेदन) और शिरोधारा जैसी आरामदायक थेरेपी होती हैं जो दर्द, जकड़न और तनाव कम करती हैं।" },
      { q: "क्या बीपी या शुगर की दवा के साथ आयुर्वेदिक दवा ले सकते हैं?", a: "हाँ, बस अपनी पुरानी दवा का पर्चा डॉक्टर को दिखा दें ताकि वे सुरक्षित सलाह दे सकें।" },
      { q: "क्या घुटनों और कमर के दर्द में आयुष से आराम मिलता है?", a: "जी हाँ, आयुर्वेदिक दवा और तेल मालिश/भाप से जोड़ों के दर्द और जकड़न में बहुत राहत मिलती है।" },
      { q: "क्या पंचकर्म के लिए पहले से फोन करना जरूरी है?", a: "हाँ, +91 99711 12055 पर कॉल करने से थेरेपी का समय पहले से तय हो जाता है।" },
      { q: "क्या महिलाओं और बुजुर्गों के लिए अलग और सुरक्षित व्यवस्था है?", a: "जी हाँ, हर मरीज़ की गोपनीयता, आराम और सम्मान का पूरा ध्यान रखा जाता है।" },
    ],
  },
};

const treatmentLinks = [
  "/services/ayurvedic-consultation",
  "/services/panchakarma-therapy",
  "/services/abhyanga-massage",
  "/services/shirodhara-therapy",
  "/services/shirodhara-therapy",
  "/services/herbal-medicine",
  "/services/joint-pain-arthritis",
  "/services/digestive-health",
  "/services/digestive-health",
  "/services/stress-sleep-management",
  "/services/skin-hair-care",
  "/services/immunity-wellness",
  "/services/lifestyle-dietary-consultation",
  "/services/preventive-healthcare",
];

export default function AyushContent() {
  const { lang } = useLanguage();
  const t = content[lang] || content.en;

  return (
    <>
      <PageHero
        eyebrow={t.eyebrow}
        title={t.heroTitle}
        text={t.heroText}
        image="/images/ayush-clinic.jpg"
      />

      <section className="section">
        <div className="container intro-grid">
          <div className="image-stack">
            <div className="image-main tall">
              <Image
                src="/images/ayurveda-consult.jpg"
                alt="Ayurvedic consultation"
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
            <span className="section-tag">{t.tag}</span>
            <h2>{t.heading}</h2>
            <p className="lead">{t.lead}</p>
            <p>{t.body}</p>
            <div className="ayush-icons">
              <span><Flower2 size={16} /> {t.icons[0]}</span>
              <span><SunMedium size={16} /> {t.icons[1]}</span>
              <span><Salad size={16} /> {t.icons[2]}</span>
            </div>
            <div className="service-detail-actions">
              <Link className="btn btn-primary" href="/contact#appointment">
                <CalendarCheck size={17} /> {t.bookBtn}
              </Link>
            </div>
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

      <section className="section treatment-section">
        <div className="container treatment-grid">
          <div>
            <span className="section-tag eyebrow-light">{t.listTag}</span>
            <h2>{t.listTitle}</h2>
            <p>{t.listDesc}</p>
            <div className="treatment-list">
              {t.treatments.map((x, idx) => (
                <Link
                  key={x}
                  href={treatmentLinks[idx] || "/services/ayurvedic-consultation"}
                  className="treatment-link-item"
                >
                  <Check size={16} />
                  <span>{x}</span>
                </Link>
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
              src="/images/panchakarma.jpg"
              alt="Panchakarma therapy"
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

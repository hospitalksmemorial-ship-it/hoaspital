"use client";

import { createContext, useContext, useEffect, useState } from "react";

const LanguageContext = createContext({
  lang: "en",
  setLang: () => {},
});

const STORAGE_KEY = "ksmh_lang";

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState("en");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "hi" || saved === "en") {
        setLangState(saved);
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const setLang = (next) => {
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
      document.documentElement.lang = next === "hi" ? "hi" : "en";
    } catch {
      // Ignore storage access errors
    }
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}

export const translations = {
  en: {
    brandName: "K.S. Memorial Hospital",
    brandSub: "Health & Rehab Science (AYUSH) · Raebareli",
    bookOpd: "Book OPD",
    opdRegistration: "OPD Registration",
    helplineShort: "24×7: +91 99711 12055",
    helplineBadge: "24×7 HELPLINE",
    open24Hours: "Open 24 Hours · All 7 Days",
    noticesLabel: "NOTICES",
    tickerText:
      "OPD & 24×7 Helpline Active (+91 99711 12055) · AYUSH & Ayurveda, Panchakarma, Physiotherapy, Audiology & Speech Therapy Services Available · Please call before visiting to confirm specialist OPD timing.",
    nav: {
      home: "Home",
      about: "About Hospital",
      services: "Departments & Services",
      ayush: "AYUSH Wing",
      patients: "Patient Corner",
      camps: "Health Camps",
      gallery: "Gallery",
      donate: "Donate",
      contact: "Contact & OPD",
    },
    hero: {
      slides: [
        {
          badge: "Hospital Campus",
          title: "K.S. Memorial Hospital, Raebareli",
          subtitle: "24×7 Healthcare, AYUSH, Physiotherapy, Audiology & Rehabilitation Services",
        },
        {
          badge: "OPD Services",
          title: "OPD & Clinical Consultation",
          subtitle: "Patient-first medical guidance and coordinated multidisciplinary care",
        },
        {
          badge: "AYUSH Wing",
          title: "AYUSH & Ayurveda Department",
          subtitle: "Traditional Ayurveda, Panchakarma therapy and preventive health care",
        },
        {
          badge: "Rehabilitation",
          title: "Physiotherapy & Rehabilitation Unit",
          subtitle: "Pain management, mobility recovery and post-surgical physiotherapy",
        },
        {
          badge: "Speech & Hearing",
          title: "Audiology & Speech Therapy",
          subtitle: "Hearing assessment, pure tone audiometry and speech-language support",
        },
      ],
      deskTitle: "OPD & Hospital Desk",
      hoursLabel: "Hospital Hours",
      hoursValue: "Open 24 Hours · All 7 Days",
      helplineLabel: "24×7 Helpline & Enquiry",
      addressLabel: "Hospital Address",
      addressValue: "Gram Pyarepur, Post Harchandpur, Raebareli (UP)",
      deskNote:
        "Please call the hospital desk before arriving to confirm specialist OPD availability.",
      bookBtn: "Book OPD Appointment",
      deptsBtn: "View All Departments",
    },
    home: {
      quickLinks: [
        { title: "OPD Appointment", subtitle: "Request consultation via WhatsApp", href: "/contact#appointment" },
        { title: "AYUSH & Ayurveda", subtitle: "Panchakarma & natural wellness", href: "/ayush" },
        { title: "Donate / Support", subtitle: "Support hospital & patient care", href: "/donate" },
        { title: "24×7 Helpline Desk", subtitle: "+91 99711 12055", href: "tel:+919971112055", external: true },
      ],
      photoCaption: "Patient-Centered OPD Consultation · K.S. Memorial Hospital, Raebareli",
      aboutTag: "About K.S. Memorial Hospital",
      aboutTitle: "Comprehensive Healthcare, AYUSH & Rehabilitation in Raebareli.",
      aboutLead:
        "K.S. Memorial Hospital for Health and Rehab Science (AYUSH) brings medical consultation, traditional AYUSH care and rehabilitation services together for patients and families.",
      aboutBody:
        "Located in Gram Pyarepur, Post Harchandpur, Raebareli, our hospital supports health promotion, functional recovery, speech and hearing care, and preventive wellness across all age groups.",
      aboutChecks: [
        "Qualified practitioners & ethical clinical care",
        "Dedicated OPD, physiotherapy, audiology & AYUSH units",
        "Clean, accessible care with respect for patient dignity",
      ],
      aboutLink: "Read more about our hospital",
      opdTag: "Hospital OPD Directory",
      opdTitle: "Departments & Available Services",
      opdLeadPre: "Call our 24×7 desk at",
      opdLeadPost: "before visiting to confirm specialist OPD timing.",
      thDept: "Department",
      thServices: "Key Services & Care",
      thAvail: "Availability",
      thAction: "Action",
      viewBook: "View / Book",
      opdRows: [
        {
          dept: "General & OPD Consultation",
          focus: "Primary medical check-up, follow-up & referral guidance",
          availability: "24×7 Desk Support",
          href: "/contact#appointment",
        },
        {
          dept: "AYUSH & Ayurveda Wing",
          focus: "Ayurvedic consultation, Panchakarma, Abhyanga & Shirodhara",
          availability: "By OPD Schedule",
          href: "/ayush",
        },
        {
          dept: "Physiotherapy & Rehabilitation",
          focus: "Joint & back pain, stroke/neuro rehab & post-surgery mobility",
          availability: "OPD Hours",
          href: "/services/physiotherapy",
        },
        {
          dept: "Audiology & Hearing Care",
          focus: "Pure tone audiometry, hearing-aid evaluation & tinnitus care",
          availability: "OPD Hours",
          href: "/services/audiology",
        },
        {
          dept: "Speech & Language Therapy",
          focus: "Child & adult speech, fluency and communication development",
          availability: "OPD Hours",
          href: "/services/speech-therapy",
        },
        {
          dept: "Counselling & Wellness",
          focus: "Individual & family mental wellness and lifestyle guidance",
          availability: "By Appointment",
          href: "/services/counselling",
        },
      ],
      deptTag: "Hospital Departments",
      deptTitle: "Clinical & Rehabilitation Departments",
      deptDesc:
        "Explore specialised hospital departments supporting medical consultation, AYUSH treatment, physiotherapy, speech therapy and hearing care.",
      viewDept: "View Department",
      viewAllDepts: "View All Hospital Departments",
      cards: [
        {
          tag: "AYUSH Department",
          title: "AYUSH & Ayurveda",
          text: "Traditional healthcare, Panchakarma, preventive guidance and natural wellness delivered with individual attention.",
        },
        {
          tag: "Rehabilitation",
          title: "Physiotherapy & Rehab",
          text: "Support for pain management, mobility, strength, neurological and post-surgical recovery.",
        },
        {
          tag: "Speech & Hearing",
          title: "Audiology & Hearing Care",
          text: "Hearing assessment, pure tone audiometry, hearing-aid support, tinnitus and balance evaluation.",
        },
      ],
      ayushTag: "AYUSH & Natural Wellness Wing",
      ayushTitle: "Traditional AYUSH Healthcare & Panchakarma",
      ayushDesc:
        "Our AYUSH department supports preventive care, chronic wellness management and balanced living, guided by practitioner availability and clinical standards.",
      ayushPills: ["Ayurveda", "Yoga & Naturopathy", "Panchakarma", "Lifestyle Guidance"],
      ayushBtn: "Explore AYUSH Department",
      whyTag: "Patient Care Standards",
      whyTitle: "Reliable Hospital Care for Every Family",
      whyLead:
        "A clean, patient-friendly hospital environment in Raebareli designed to make every visitor feel heard, respected and properly guided.",
      whyBtn: "Contact Hospital Desk",
      whyItems: [
        {
          title: "Comprehensive Care",
          text: "Medical consultation, AYUSH and rehabilitation under one coordinated hospital team.",
        },
        {
          title: "Compassion First",
          text: "Respectful attention focused on patient safety, dignity and individual recovery.",
        },
        {
          title: "Holistic Wellness",
          text: "Traditional AYUSH systems complement prevention and healthier daily living.",
        },
        {
          title: "Communication Care",
          text: "Dedicated support for speech, language, audiology and hearing health needs.",
        },
      ],
      visitTag: "Patient Visit Guidelines",
      visitTitle: "Before Visiting the Hospital",
      visitDesc:
        "Simple preparation helps our hospital desk register your visit and guide you to the right department quickly.",
      visitSteps: [
        {
          badge: "Step 01",
          title: "Confirm OPD Availability",
          text: "Call our 24-hour desk (+91 99711 12055) before your visit to confirm doctor and department hours.",
        },
        {
          badge: "Step 02",
          title: "Bring Medical Records",
          text: "Carry previous reports, prescriptions and identification if required.",
        },
        {
          badge: "Step 03",
          title: "Consult Your Care Team",
          text: "Discuss your concerns clearly and follow the clinician’s treatment plan.",
        },
      ],
    },
    cta: {
      tag: "24×7 Hospital Assistance",
      title: "Need OPD Timing or Appointment Support?",
      desc: "Speak with our hospital helpdesk for consultation availability, department information and patient guidance.",
      callBtn: "Call +91 99711 12055",
      bookBtn: "Book OPD Appointment",
    },
    footer: {
      desc: "K.S. Memorial Hospital for Health and Rehab Science (AYUSH) provides accessible medical consultation, AYUSH wellness, physiotherapy, audiology and speech rehabilitation services in Raebareli.",
      hours: "Open 24 Hours · 7 Days a Week",
      linksTitle: "Hospital Links",
      addressTitle: "Address & Helpline",
      address: "Gram Pyarepur, Post Harchandpur, Tehsil Sadar, Raebareli, Uttar Pradesh - 229303",
      helplineSuffix: "(24×7 Helpline)",
      copyright: "K.S. Memorial Hospital for Health & Rehab Science (AYUSH), Raebareli.",
      motto: "Care · Cure · Rehabilitation",
    },
    donate: {
      eyebrow: "Support Patient Care",
      heroTitle: "Donate to K.S. Memorial Hospital Trust",
      heroText:
        "Your contribution helps us serve needy patients, strengthen AYUSH & rehabilitation facilities, and keep community healthcare accessible in Raebareli.",
      infoTag: "Why Your Support Matters",
      infoTitle: "Every contribution directly supports community healthcare.",
      infoLead:
        "K.S. Memorial Hospital for Health and Rehab Science (AYUSH) serves rural and semi-urban families in Raebareli. Voluntary donations help subsidise care for underprivileged patients and upgrade medical & rehab equipment.",
      causes: [
        {
          title: "Needy Patient OPD & Rehab Support",
          desc: "Helps provide consultation, physiotherapy, and speech/hearing therapy support to economically weaker families.",
        },
        {
          title: "AYUSH & Herbal Medicine Fund",
          desc: "Supports accessible Ayurvedic care, Panchakarma therapy, and preventive health camps.",
        },
        {
          title: "Medical & Rehab Equipment",
          desc: "Helps maintain and upgrade physiotherapy machines, audiology tools, and hospital facilities.",
        },
      ],
      trustCardTitle: "Official Hospital Trust Desk",
      trustCardDesc:
        "All donations are coordinated directly through the K.S. Memorial Hospital Trust office so you receive verified Trust payment details and an official receipt.",
      formTitle: "Make a Donation Pledge",
      formSub:
        "Select an amount and purpose below. You will be connected directly to our Hospital Trust desk on WhatsApp (+91 99711 12055) for official UPI / Bank details and receipt.",
      amountLabel: "Select Donation Amount (₹)",
      customAmountLabel: "Or Enter Custom Amount (₹)",
      customPlaceholder: "e.g. 1500",
      purposeLabel: "Donation Purpose",
      purposes: [
        "General Hospital & Patient Care",
        "Needy Patient OPD / Rehab Support",
        "AYUSH & Medicine Fund",
        "Medical Equipment & Campus Development",
      ],
      nameLabel: "Donor Full Name",
      namePlaceholder: "Your full name",
      phoneLabel: "Mobile Number",
      phonePlaceholder: "10-digit mobile number",
      noteLabel: "Message / Dedication (Optional)",
      notePlaceholder: "Any note or receipt preference",
      submitBtn: "Proceed to Donate via Hospital Trust WhatsApp",
      formFoot:
        "For direct bank transfer or in-person donation at the hospital, call +91 99711 12055 or email ksmemorialhospitaltrust@gmail.com.",
      successTitle: "Opening Hospital Trust WhatsApp…",
      successDesc:
        "If WhatsApp did not open automatically, tap the green button below to receive official Trust UPI / Bank details and your donation receipt from +91 99711 12055.",
      openWhatsapp: "Open WhatsApp & Confirm",
      editBtn: "Edit details",
    },
    form: {
      name: "Full name",
      namePlaceholder: "Patient name",
      phone: "Phone number",
      phonePlaceholder: "10-digit mobile number",
      service: "Department / Service",
      servicePlaceholder: "Select a department",
      date: "Preferred date",
      message: "Message",
      messagePlaceholder: "Symptoms, preferred timing, or how we can help",
      submit: "Send Appointment on WhatsApp",
      hint: "Tap above to send your details directly to K.S. Memorial Hospital on WhatsApp (+91 99711 12055).",
      redirectTitle: "Redirecting to WhatsApp…",
      redirectDesc:
        "If WhatsApp did not open automatically, tap the green button below to send your appointment details to",
      openBtn: "Open WhatsApp & Send",
      editBtn: "Edit details",
    },
  },
  hi: {
    brandName: "के.एस. मेमोरियल हॉस्पिटल",
    brandSub: "स्वास्थ्य एवं पुनर्वास विज्ञान (आयुष) · रायबरेली",
    bookOpd: "OPD बुक करें",
    opdRegistration: "OPD पंजीकरण",
    helplineShort: "24×7: +91 99711 12055",
    helplineBadge: "24×7 हेल्पलाइन",
    open24Hours: "24 घंटे खुला · सप्ताह के सातों दिन",
    noticesLabel: "सूचना",
    tickerText:
      "OPD एवं 24×7 हेल्पलाइन सक्रिय (+91 99711 12055) · आयुष एवं आयुर्वेद, पंचकर्म, फिजियोथेरेपी, ऑडियोलॉजी एवं स्पीच थेरेपी सेवाएँ उपलब्ध · डॉक्टर की उपलब्धता जानने के लिए आने से पहले कॉल करें।",
    nav: {
      home: "मुख्य पृष्ठ",
      about: "अस्पताल परिचय",
      services: "विभाग एवं सेवाएँ",
      ayush: "आयुष विभाग",
      patients: "रोगी सहायता",
      camps: "स्वास्थ्य शिविर",
      gallery: "गैलरी",
      donate: "दान करें",
      contact: "संपर्क एवं OPD",
    },
    hero: {
      slides: [
        {
          badge: "अस्पताल परिसर",
          title: "के.एस. मेमोरियल हॉस्पिटल, रायबरेली",
          subtitle: "24×7 स्वास्थ्य सेवा, आयुष, फिजियोथेरेपी, ऑडियोलॉजी एवं पुनर्वास सेवाएँ",
        },
        {
          badge: "OPD सेवाएँ",
          title: "OPD एवं चिकित्सकीय परामर्श",
          subtitle: "रोगी-केंद्रित चिकित्सा मार्गदर्शन और समन्वित देखभाल",
        },
        {
          badge: "आयुष विंग",
          title: "आयुष एवं आयुर्वेद विभाग",
          subtitle: "पारंपरिक आयुर्वेद, पंचकर्म चिकित्सा और निवारक स्वास्थ्य देखभाल",
        },
        {
          badge: "पुनर्वास विभाग",
          title: "फिजियोथेरेपी एवं पुनर्वास इकाई",
          subtitle: "दर्द निवारण, शारीरिक गतिशीलता सुधार और सर्जरी के बाद पुनर्वास",
        },
        {
          badge: "वाक् एवं श्रवण",
          title: "ऑडियोलॉजी एवं स्पीच थेरेपी",
          subtitle: "सुनने की जाँच, प्योर टोन ऑडियोमेट्री और वाक्-भाषा सहायता",
        },
      ],
      deskTitle: "OPD एवं अस्पताल सहायता डेस्क",
      hoursLabel: "अस्पताल का समय",
      hoursValue: "24 घंटे खुला · सातों दिन",
      helplineLabel: "24×7 हेल्पलाइन एवं पूछताछ",
      addressLabel: "अस्पताल का पता",
      addressValue: "ग्राम प्यारेपुर, पोस्ट हरचंदपुर, रायबरेली (उ.प्र.)",
      deskNote:
        "कृपया विशेषज्ञ डॉक्टर के OPD समय की पुष्टि के लिए आने से पहले अस्पताल डेस्क पर कॉल करें।",
      bookBtn: "OPD अपॉइंटमेंट बुक करें",
      deptsBtn: "सभी विभाग देखें",
    },
    home: {
      quickLinks: [
        { title: "OPD अपॉइंटमेंट", subtitle: "व्हाट्सऐप द्वारा परामर्श बुक करें", href: "/contact#appointment" },
        { title: "आयुष एवं आयुर्वेद", subtitle: "पंचकर्म एवं प्राकृतिक स्वास्थ्य", href: "/ayush" },
        { title: "दान / सहयोग करें", subtitle: "रोगी एवं अस्पताल सेवा में सहयोग", href: "/donate" },
        { title: "24×7 हेल्पलाइन डेस्क", subtitle: "+91 99711 12055", href: "tel:+919971112055", external: true },
      ],
      photoCaption: "रोगी-केंद्रित OPD परामर्श · के.एस. मेमोरियल हॉस्पिटल, रायबरेली",
      aboutTag: "अस्पताल के बारे में",
      aboutTitle: "रायबरेली में समग्र स्वास्थ्य सेवा, आयुष एवं पुनर्वास।",
      aboutLead:
        "के.एस. मेमोरियल हॉस्पिटल फॉर हेल्थ एंड रिहैब साइंस (आयुष) रोगियों और परिवारों के लिए आधुनिक चिकित्सकीय परामर्श, पारंपरिक आयुष उपचार और पुनर्वास सेवाओं को एक स्थान पर उपलब्ध कराता है।",
      aboutBody:
        "ग्राम प्यारेपुर, पोस्ट हरचंदपुर, रायबरेली में स्थित हमारा अस्पताल सभी आयु वर्गों के लिए स्वास्थ्य संवर्धन, शारीरिक सुधार, वाक् एवं श्रवण देखभाल और निवारक स्वास्थ्य सेवाएँ प्रदान करता है।",
      aboutChecks: [
        "योग्य चिकित्सक एवं नैतिक स्वास्थ्य सेवा",
        "समर्पित OPD, फिजियोथेरेपी, ऑडियोलॉजी एवं आयुष इकाइयाँ",
        "रोगी की गरिमा, सुरक्षा और स्वच्छ वातावरण का पूर्ण सम्मान",
      ],
      aboutLink: "अस्पताल के बारे में और जानें",
      opdTag: "अस्पताल OPD निर्देशिका",
      opdTitle: "उपलब्ध विभाग एवं सेवाएँ",
      opdLeadPre: "विशेषज्ञ OPD समय की पुष्टि के लिए आने से पहले हमारी 24×7 हेल्पलाइन",
      opdLeadPost: "पर कॉल करें।",
      thDept: "विभाग",
      thServices: "प्रमुख सेवाएँ एवं देखभाल",
      thAvail: "उपलब्धता",
      thAction: "कार्रवाई",
      viewBook: "देखें / बुक करें",
      opdRows: [
        {
          dept: "सामान्य एवं OPD परामर्श",
          focus: "प्राथमिक स्वास्थ्य जाँच, फॉलो-अप एवं परामर्श मार्गदर्शन",
          availability: "24×7 डेस्क सहायता",
          href: "/contact#appointment",
        },
        {
          dept: "आयुष एवं आयुर्वेद विभाग",
          focus: "आयुर्वेदिक परामर्श, पंचकर्म, अभ्यंग एवं शिरोधारा",
          availability: "OPD समय अनुसार",
          href: "/ayush",
        },
        {
          dept: "फिजियोथेरेपी एवं पुनर्वास",
          focus: "जोड़ों व कमर दर्द, न्यूरो रिहैब और सर्जरी के बाद रिकवरी",
          availability: "OPD समय",
          href: "/services/physiotherapy",
        },
        {
          dept: "ऑडियोलॉजी एवं श्रवण देखभाल",
          focus: "प्योर टोन ऑडियोमेट्री, हियरिंग-एड सहायता और टिनिटस जाँच",
          availability: "OPD समय",
          href: "/services/audiology",
        },
        {
          dept: "स्पीच एवं लैंग्वेज थेरेपी",
          focus: "बच्चों व बड़ों में वाक्, भाषा और संचार विकास सहायता",
          availability: "OPD समय",
          href: "/services/speech-therapy",
        },
        {
          dept: "काउंसलिंग एवं मानसिक स्वास्थ्य",
          focus: "व्यक्तिगत व पारिवारिक परामर्श, तनाव प्रबंधन एवं जीवनशैली सलाह",
          availability: "अपॉइंटमेंट द्वारा",
          href: "/services/counselling",
        },
      ],
      deptTag: "चिकित्सा विभाग",
      deptTitle: "चिकित्सकीय एवं पुनर्वास विभाग",
      deptDesc:
        "चिकित्सकीय परामर्श, आयुष उपचार, फिजियोथेरेपी, स्पीच थेरेपी और श्रवण देखभाल से जुड़े हमारे प्रमुख विभाग देखें।",
      viewDept: "विभाग देखें",
      viewAllDepts: "सभी अस्पताल विभाग देखें",
      cards: [
        {
          tag: "आयुष विभाग",
          title: "आयुष एवं आयुर्वेद",
          text: "पारंपरिक स्वास्थ्य देखभाल, पंचकर्म, निवारक सलाह और व्यक्तिगत ध्यान के साथ प्राकृतिक उपचार।",
        },
        {
          tag: "पुनर्वास",
          title: "फिजियोथेरेपी एवं रिहैब",
          text: "दर्द निवारण, गतिशीलता, मांसपेशियों की मजबूती, न्यूरो और पोस्ट-सर्जिकल रिकवरी में सहायता।",
        },
        {
          tag: "वाक् एवं श्रवण",
          title: "ऑडियोलॉजी एवं श्रवण देखभाल",
          text: "सुनने की जाँच, प्योर टोन ऑडियोमेट्री, हियरिंग-एड सहायता, टिनिटस एवं संतुलन मूल्यांकन।",
        },
      ],
      ayushTag: "आयुष एवं प्राकृतिक स्वास्थ्य विंग",
      ayushTitle: "पारंपरिक आयुष चिकित्सा एवं पंचकर्म",
      ayushDesc:
        "हमारा आयुष विभाग चिकित्सक की उपलब्धता और नैदानिक मानकों के अनुसार निवारक देखभाल, दीर्घकालिक स्वास्थ्य प्रबंधन और संतुलित जीवनशैली में सहायता करता है।",
      ayushPills: ["आयुर्वेद", "योग एवं प्राकृतिक चिकित्सा", "पंचकर्म", "जीवनशैली मार्गदर्शन"],
      ayushBtn: "आयुष विभाग देखें",
      whyTag: "रोगी देखभाल मानक",
      whyTitle: "हर परिवार के लिए विश्वसनीय अस्पताल सेवा",
      whyLead:
        "रायबरेली में एक स्वच्छ और रोगी-अनुकूल अस्पताल वातावरण, जहाँ हर व्यक्ति की बात ध्यान से सुनी और समझी जाती है।",
      whyBtn: "अस्पताल डेस्क से संपर्क करें",
      whyItems: [
        {
          title: "समग्र देखभाल",
          text: "चिकित्सकीय परामर्श, आयुष और पुनर्वास एक समन्वित अस्पताल टीम के अंतर्गत।",
        },
        {
          title: "संवेदनशील व्यवहार",
          text: "रोगी की सुरक्षा, गोपनीयता, सम्मान और व्यक्तिगत सुधार पर विशेष ध्यान।",
        },
        {
          title: "संपूर्ण स्वास्थ्य",
          text: "पारंपरिक आयुष पद्धतियाँ रोग निवारण और स्वस्थ जीवनशैली को बढ़ावा देती हैं।",
        },
        {
          title: "संचार एवं श्रवण सेवा",
          text: "वाक्, भाषा, ऑडियोलॉजी और श्रवण स्वास्थ्य आवश्यकताओं के लिए समर्पित सहयोग।",
        },
      ],
      visitTag: "अस्पताल आने से पहले",
      visitTitle: "रोगियों के लिए आवश्यक निर्देश",
      visitDesc:
        "थोड़ी सी तैयारी से हमारे अस्पताल डेस्क को आपका पंजीकरण करने और सही विभाग में भेजने में आसानी होती है।",
      visitSteps: [
        {
          badge: "चरण 01",
          title: "OPD समय की पुष्टि करें",
          text: "आने से पहले हमारी 24×7 हेल्पलाइन (+91 99711 12055) पर कॉल करके डॉक्टर का समय कन्फर्म करें।",
        },
        {
          badge: "चरण 02",
          title: "चिकित्सा रिकॉर्ड साथ लाएँ",
          text: "पुरानी जाँच रिपोर्ट, पर्चा (प्रिस्क्रिप्शन) और आवश्यक पहचान पत्र साथ लेकर आएँ।",
        },
        {
          badge: "चरण 03",
          title: "चिकित्सक से परामर्श करें",
          text: "अपनी समस्या स्पष्ट रूप से बताएँ और डॉक्टर द्वारा बताई गई उपचार योजना का पालन करें।",
        },
      ],
    },
    cta: {
      tag: "24×7 अस्पताल सहायता",
      title: "OPD समय या अपॉइंटमेंट सहायता चाहिए?",
      desc: "डॉक्टर की उपलब्धता, विभाग की जानकारी और रोगी मार्गदर्शन के लिए हमारे अस्पताल हेल्पडेस्क से बात करें।",
      callBtn: "कॉल करें +91 99711 12055",
      bookBtn: "OPD अपॉइंटमेंट बुक करें",
    },
    footer: {
      desc: "के.एस. मेमोरियल हॉस्पिटल फॉर हेल्थ एंड रिहैब साइंस (आयुष) रायबरेली में सुलभ चिकित्सकीय परामर्श, आयुष चिकित्सा, फिजियोथेरेपी, ऑडियोलॉजी एवं स्पीच पुनर्वास सेवाएँ प्रदान करता है।",
      hours: "24 घंटे खुला · सप्ताह के सातों दिन",
      linksTitle: "अस्पताल लिंक",
      addressTitle: "पता एवं हेल्पलाइन",
      address: "ग्राम प्यारेपुर, पोस्ट हरचंदपुर, तहसील सदर, रायबरेली, उत्तर प्रदेश - 229303",
      helplineSuffix: "(24×7 हेल्पलाइन)",
      copyright: "के.एस. मेमोरियल हॉस्पिटल फॉर हेल्थ एंड रिहैब साइंस (आयुष), रायबरेली।",
      motto: "सेवा · उपचार · पुनर्वास",
    },
    donate: {
      eyebrow: "रोगी सेवा में सहयोग",
      heroTitle: "के.एस. मेमोरियल हॉस्पिटल ट्रस्ट को दान करें",
      heroText:
        "आपका सहयोग जरूरतमंद रोगियों के उपचार, आयुष व पुनर्वास सुविधाओं को मजबूत करने और रायबरेली में सुलभ स्वास्थ्य सेवा प्रदान करने में मदद करता है।",
      infoTag: "आपका सहयोग क्यों महत्वपूर्ण है",
      infoTitle: "आपका हर योगदान सीधे रोगियों की सेवा में काम आता है।",
      infoLead:
        "के.एस. मेमोरियल हॉस्पिटल फॉर हेल्थ एंड रिहैब साइंस (आयुष) रायबरेली के ग्रामीण व कस्बाई परिवारों की सेवा करता है। स्वैच्छिक दान से आर्थिक रूप से कमजोर रोगियों की मदद और चिकित्सा उपकरणों का विस्तार होता है।",
      causes: [
        {
          title: "जरूरतमंद रोगी OPD एवं रिहैब सहायता",
          desc: "आर्थिक रूप से कमजोर परिवारों को परामर्श, फिजियोथेरेपी और वाक्/श्रवण चिकित्सा उपलब्ध कराने में मदद।",
        },
        {
          title: "आयुष एवं औषधि कोष",
          desc: "सुलभ आयुर्वेदिक उपचार, पंचकर्म चिकित्सा और निशुल्क स्वास्थ्य शिविरों में सहयोग।",
        },
        {
          title: "चिकित्सा एवं पुनर्वास उपकरण",
          desc: "फिजियोथेरेपी मशीनों, ऑडियोलॉजी उपकरणों और अस्पताल सुविधाओं के उन्नयन में सहायता।",
        },
      ],
      trustCardTitle: "आधिकारिक अस्पताल ट्रस्ट डेस्क",
      trustCardDesc:
        "सभी दान सीधे के.एस. मेमोरियल हॉस्पिटल ट्रस्ट कार्यालय के माध्यम से समन्वित किए जाते हैं ताकि आपको सत्यापित ट्रस्ट भुगतान विवरण और आधिकारिक रसीद प्राप्त हो।",
      formTitle: "दान / सहयोग फॉर्म",
      formSub:
        "नीचे राशि और उद्देश्य चुनें। आधिकारिक ट्रस्ट UPI / बैंक विवरण और रसीद प्राप्त करने के लिए आप सीधे अस्पताल ट्रस्ट व्हाट्सऐप (+91 99711 12055) से जुड़ेंगे।",
      amountLabel: "दान राशि चुनें (₹)",
      customAmountLabel: "या अपनी इच्छित राशि लिखें (₹)",
      customPlaceholder: "जैसे 1500",
      purposeLabel: "दान का उद्देश्य",
      purposes: [
        "सामान्य अस्पताल एवं रोगी सेवा",
        "जरूरतमंद रोगी OPD / पुनर्वास सहायता",
        "आयुष एवं औषधि कोष",
        "चिकित्सा उपकरण एवं परिसर विकास",
      ],
      nameLabel: "दाता का पूरा नाम",
      namePlaceholder: "आपका पूरा नाम",
      phoneLabel: "मोबाइल नंबर",
      phonePlaceholder: "10 अंकों का मोबाइल नंबर",
      noteLabel: "संदेश / विवरण (वैकल्पिक)",
      notePlaceholder: "कोई संदेश या रसीद संबंधी जानकारी",
      submitBtn: "अस्पताल ट्रस्ट व्हाट्सऐप पर दान आगे बढ़ाएँ",
      formFoot:
        "अस्पताल में सीधे बैंक ट्रांसफर या व्यक्तिगत दान के लिए +91 99711 12055 पर कॉल करें या ksmemorialhospitaltrust@gmail.com पर ईमेल करें।",
      successTitle: "अस्पताल ट्रस्ट व्हाट्सऐप खुल रहा है…",
      successDesc:
        "यदि व्हाट्सऐप अपने आप नहीं खुला, तो नीचे हरे बटन पर टैप करके +91 99711 12055 से आधिकारिक ट्रस्ट UPI / बैंक विवरण और रसीद प्राप्त करें।",
      openWhatsapp: "व्हाट्सऐप खोलें और पुष्टि करें",
      editBtn: "विवरण बदलें",
    },
    form: {
      name: "पूरा नाम",
      namePlaceholder: "रोगी का नाम",
      phone: "मोबाइल नंबर",
      phonePlaceholder: "10 अंकों का मोबाइल नंबर",
      service: "विभाग / सेवा",
      servicePlaceholder: "विभाग चुनें",
      date: "पसंदीदा तारीख",
      message: "संदेश",
      messagePlaceholder: "लक्षण, पसंदीदा समय या अन्य जानकारी",
      submit: "व्हाट्सऐप पर अपॉइंटमेंट भेजें",
      hint: "व्हाट्सऐप (+91 99711 12055) पर के.एस. मेमोरियल हॉस्पिटल को सीधे विवरण भेजने के लिए ऊपर टैप करें।",
      redirectTitle: "व्हाट्सऐप पर जा रहे हैं…",
      redirectDesc:
        "यदि व्हाट्सऐप अपने आप नहीं खुला, तो नीचे हरे बटन पर टैप करके अपना अपॉइंटमेंट विवरण भेजें:",
      openBtn: "व्हाट्सऐप खोलें और भेजें",
      editBtn: "विवरण बदलें",
    },
  },
};

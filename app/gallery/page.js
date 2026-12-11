import FilterablePhotoGrid from "@/components/FilterablePhotoGrid";
import realGalleryPhotos from "@/data/gallery-photos.json";

export const metadata = { title: "Gallery" };

const featuredPhotos = [
  {
    src: "/images/hospital-campus.jpg",
    category: "wards",
    enTitle: "Hospital Campus",
    hiTitle: "अस्पताल परिसर",
    enText: "A welcoming hospital environment in Pyarepur.",
    hiText: "प्यारेपुर में स्थित के.एस. मेमोरियल अस्पताल परिसर।",
  },
  {
    src: "/images/consultation-family.jpg",
    category: "opd",
    enTitle: "Patient Consultation",
    hiTitle: "रोगी परामर्श",
    enText: "Listening carefully to patients and families.",
    hiText: "मरीजों और परिवारों की समस्या ध्यानपूर्वक सुनते चिकित्सक।",
  },
  {
    src: "/images/waiting-area.jpg",
    category: "opd",
    enTitle: "Comfortable Waiting Area",
    hiTitle: "प्रतीक्षालय कक्ष",
    enText: "A clean and comfortable space for visitors.",
    hiText: "मरीजों और परिजनों के लिए स्वच्छ एवं आरामदायक प्रतीक्षालय।",
  },
  {
    src: "/images/physiotherapy.jpg",
    category: "physio",
    enTitle: "Physiotherapy",
    hiTitle: "फिजियोथेरेपी",
    enText: "Mobility, strength and rehabilitation support.",
    hiText: "जोड़ों, मांसपेशियों और पुनर्वास हेतु फिजियोथेरेपी सेवा।",
  },
  {
    src: "/images/audiology.jpg",
    category: "audiology",
    enTitle: "Audiology Care",
    hiTitle: "ऑडियोलॉजी सेवा",
    enText: "Hearing assessment and support services.",
    hiText: "श्रवण जांच एवं हियरिंग एड सहायता सेवा।",
  },
  {
    src: "/images/ayush-clinic.jpg",
    category: "opd",
    enTitle: "AYUSH Consultation",
    hiTitle: "आयुष परामर्श",
    enText: "Holistic health and natural wellness guidance.",
    hiText: "संपूर्ण स्वास्थ्य और प्राकृतिक चिकित्सा मार्गदर्शन।",
  },
  {
    src: "/images/counselling.jpg",
    category: "opd",
    enTitle: "Counselling Support",
    hiTitle: "परामर्श सहायता",
    enText: "A considered space for emotional wellness.",
    hiText: "मानसिक एवं पारिवारिक स्वास्थ्य परामर्श कक्ष।",
  },
  {
    src: "/images/panchakarma.jpg",
    category: "physio",
    enTitle: "Panchakarma Therapy",
    hiTitle: "पंचकर्म चिकित्सा",
    enText: "Traditional wellness treatment environment.",
    hiText: "पारंपरिक आयुर्वेदिक एवं पंचकर्म उपचार कक्ष।",
  },
];

const allGalleryPhotos = [...realGalleryPhotos, ...featuredPhotos];

const categories = [
  { key: "all", en: "All Photos", hi: "सभी फ़ोटो" },
  { key: "wards", en: "Campus, Wards & OT", hi: "परिसर, वार्ड एवं ओटी" },
  { key: "opd", en: "OPD & Reception", hi: "ओपीडी एवं रिसेप्शन" },
  { key: "audiology", en: "Audiology & Speech Lab", hi: "ऑडियोलॉजी एवं स्पीच लैब" },
  { key: "physio", en: "Physiotherapy & Rehab", hi: "फिजियोथेरेपी एवं पुनर्वास" },
];

const hero = {
  eyebrowEn: "Hospital Gallery",
  eyebrowHi: "अस्पताल गैलरी",
  titleEn: "Inside K.S. Memorial Hospital, Raebareli",
  titleHi: "के.एस. मेमोरियल हॉस्पिटल की वास्तविक झलकियाँ",
  textEn:
    "Explore our real inpatient wards, operation theatre hall, OPD consultation rooms, sound-treated audiology lab, and physiotherapy rehabilitation unit.",
  textHi:
    "अस्पताल के स्वच्छ वार्ड, ऑपरेशन थिएटर, ओपीडी कक्ष, ध्वनि-रोधी ऑडियोलॉजी बूथ और फिजियोथेरेपी केंद्र की वास्तविक तस्वीरें।",
  image: "/images/hospital-hero-hd.jpg",
};

export default function GalleryPage() {
  return (
    <FilterablePhotoGrid
      photos={allGalleryPhotos}
      categories={categories}
      hero={hero}
    />
  );
}

import FilterablePhotoGrid from "@/components/FilterablePhotoGrid";
import campPhotos from "@/data/camp-photos.json";

export const metadata = {
  title: "Health Camps | K.S. Memorial Hospital",
  description:
    "Photos from free village health camps, community screening drives, and school children health & hearing check-up camps organized by K.S. Memorial Hospital, Raebareli.",
};

const categories = [
  { key: "all", en: "All Camp Photos", hi: "सभी शिविर फ़ोटो" },
  { key: "village", en: "Village Health Camps", hi: "ग्राम स्वास्थ्य शिविर" },
  { key: "community", en: "Community Screening", hi: "सामुदायिक जांच शिविर" },
  { key: "school", en: "School Health & Hearing Camps", hi: "स्कूल स्वास्थ्य एवं श्रवण शिविर" },
];

const hero = {
  eyebrowEn: "Health Camps & Outreach",
  eyebrowHi: "निःशुल्क स्वास्थ्य शिविर",
  titleEn: "Free Health Camps Across Villages & Schools",
  titleHi: "गाँवों और स्कूलों में निःशुल्क स्वास्थ्य शिविर",
  textEn:
    "Explore real moments from our free rural medical camps, ambulance outreach, community health check-ups, and school student hearing screening drives in Raebareli.",
  textHi:
    "रायबरेली के ग्रामीण क्षेत्रों में आयोजित निःशुल्क स्वास्थ्य शिविरों, दवा वितरण, सामुदायिक जांच एवं स्कूली बच्चों के श्रवण परीक्षण की वास्तविक झलकियाँ।",
  image: "/images/camp/camp-village-016.jpg",
};

export default function CampsPage() {
  return (
    <FilterablePhotoGrid
      photos={campPhotos}
      categories={categories}
      hero={hero}
    />
  );
}

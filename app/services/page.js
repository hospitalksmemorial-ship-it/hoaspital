import { Activity, AudioLines, Brain, Ear, Flower2, HeartPulse, MessageCircleMore } from "lucide-react";
import PageHero from "@/components/PageHero";
import ServiceCard from "@/components/ServiceCard";
import CTA from "@/components/CTA";

export const metadata = { title: "Healthcare Services" };

const services = [
  { image: "/images/ayush-clinic.jpg", icon: Flower2, title: "AYUSH Healthcare", text: "Traditional healthcare and holistic wellness approaches supporting prevention and balanced living.", href: "/ayush" },
  { image: "/images/ayurveda-consult.jpg", icon: HeartPulse, title: "Ayurvedic Consultation", text: "Consultation, treatment guidance, herbal approaches and lifestyle support based on availability.", href: "/ayush" },
  { image: "/images/physiotherapy.jpg", icon: Activity, title: "Physiotherapy & Rehabilitation", text: "Pain management, mobility training, neurological and post-surgical rehabilitation support." },
  { image: "/images/audiology.jpg", icon: Ear, title: "Audiology & Hearing Care", text: "Pure tone audiometry, hearing assessment, hearing-aid support, tinnitus and balance care." },
  { image: "/images/child-care.jpg", icon: AudioLines, title: "Speech & Language Therapy", text: "Evaluation and therapy support for speech, language and communication development." },
  { image: "/images/counselling.jpg", icon: Brain, title: "Counselling & Mental Wellness", text: "Individual and family counselling, stress support, emotional wellness and lifestyle guidance." },
];

export default function ServicesPage() {
  return <><PageHero eyebrow="Our services" title="Connected care for body, mind and daily life." text="Explore a multidisciplinary mix of healthcare, rehabilitation, communication and holistic wellness services." image="/images/physiotherapy.jpg" /><section className="section services-page"><div className="container"><div className="section-heading split-heading"><div><span className="eyebrow">Care options</span><h2>Find the support that fits your needs.</h2></div><p>Service availability may vary. Please call before visiting to confirm the appropriate practitioner and consultation time.</p></div><div className="service-grid service-grid-two">{services.map((s)=><ServiceCard key={s.title} {...s} />)}</div></div></section><CTA /></>;
}

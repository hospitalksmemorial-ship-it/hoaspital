import Image from "next/image";
import PageHero from "@/components/PageHero";
import CTA from "@/components/CTA";

export const metadata = { title: "Gallery" };
const images=[
  ["/images/hospital-campus.jpg","Hospital campus","A welcoming hospital environment in Pyarepur."],
  ["/images/consultation-family.jpg","Patient consultation","Listening carefully to patients and families."],
  ["/images/waiting-area.jpg","Comfortable waiting area","A clean and comfortable space for visitors."],
  ["/images/physiotherapy.jpg","Physiotherapy","Mobility, strength and rehabilitation support."],
  ["/images/audiology.jpg","Audiology care","Hearing assessment and support services."],
  ["/images/ayush-clinic.jpg","AYUSH consultation","Holistic health and natural wellness guidance."],
  ["/images/counselling.jpg","Counselling support","A considered space for emotional wellness."],
  ["/images/panchakarma.jpg","Panchakarma therapy","Traditional wellness treatment environment."],
];
export default function GalleryPage(){return <><PageHero eyebrow="Gallery" title="A closer look at care and comfort." text="Explore the hospital environment and the range of services designed around patient well-being." image="/images/hospital-hero-hd.jpg"/><section className="section"><div className="container gallery-grid">{images.map(([src,title,text],i)=><figure key={src} className={`gallery-item g${i+1}`}><Image src={src} alt={title} fill sizes="(max-width: 700px) 100vw, 50vw"/><figcaption><b>{title}</b><span>{text}</span></figcaption></figure>)}</div></section><CTA/></>}

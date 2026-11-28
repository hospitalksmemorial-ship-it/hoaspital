import Image from "next/image";
import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";

export default function PageHero({ eyebrow, title, text, image }) {
  return (
    <section className="page-hero">
      <Image src={image} alt="K.S. Memorial Hospital care environment" fill priority sizes="100vw" />
      <div className="page-hero-overlay" />
      <div className="container page-hero-content">
        <div className="breadcrumb"><Link href="/"><Home size={15} /> Home</Link><ChevronRight size={15} /><span>{eyebrow}</span></div>
        <span className="eyebrow eyebrow-light">{eyebrow}</span>
        <h1>{title}</h1>
        <p>{text}</p>
      </div>
    </section>
  );
}

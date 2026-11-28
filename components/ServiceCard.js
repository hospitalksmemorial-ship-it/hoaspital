import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function ServiceCard({ image, icon: Icon, title, text, href = "/services" }) {
  return (
    <article className="service-card">
      <div className="service-img"><Image src={image} alt="" fill sizes="(max-width: 760px) 100vw, 33vw" /></div>
      <div className="service-card-body">
        <span className="icon-tile"><Icon size={22} /></span>
        <h3>{title}</h3>
        <p>{text}</p>
        <Link href={href}>Explore care <ArrowUpRight size={17} /></Link>
      </div>
    </article>
  );
}

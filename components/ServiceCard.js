import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function ServiceCard({
  image,
  icon: Icon,
  title,
  text,
  href = "/services",
  tag = "OPD & Rehab",
  ctaLabel = "View Department",
}) {
  return (
    <article className="service-card">
      <div className="service-img">
        <Image src={image} alt={title} fill sizes="(max-width: 760px) 100vw, 33vw" />
        <span className="service-tag">{tag}</span>
      </div>
      <div className="service-card-body">
        <div className="service-card-head">
          <span className="icon-tile">
            <Icon size={20} />
          </span>
          <h3>{title}</h3>
        </div>
        <p>{text}</p>
        <Link href={href} className="service-link">
          {ctaLabel} <ArrowUpRight size={16} />
        </Link>
      </div>
    </article>
  );
}

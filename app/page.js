import Image from "next/image";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  AudioLines,
  BedDouble,
  Check,
  Clock3,
  Ear,
  HeartHandshake,
  Leaf,
  Stethoscope,
  Users,
} from "lucide-react";
import HeroSlider from "@/components/HeroSlider";
import ServiceCard from "@/components/ServiceCard";
import CTA from "@/components/CTA";

const services = [
  {
    image: "/images/ayush-clinic.jpg",
    icon: Leaf,
    tag: "AYUSH Department",
    title: "AYUSH & Ayurveda",
    text: "Traditional healthcare, Panchakarma, preventive guidance and natural wellness delivered with individual attention.",
    href: "/ayush",
  },
  {
    image: "/images/physiotherapy.jpg",
    icon: Activity,
    tag: "Rehabilitation",
    title: "Physiotherapy & Rehab",
    text: "Support for pain management, mobility, strength, neurological and post-surgical recovery.",
    href: "/services",
  },
  {
    image: "/images/audiology.jpg",
    icon: Ear,
    tag: "Speech & Hearing",
    title: "Audiology & Hearing Care",
    text: "Hearing assessment, pure tone audiometry, hearing-aid support, tinnitus and balance evaluation.",
    href: "/services",
  },
];

const hospitalHighlights = [
  { icon: Clock3, label: "24×7 Hospital Support", value: "Open all 7 days" },
  { icon: Stethoscope, label: "OPD & Consultation", value: "Multidisciplinary care" },
  { icon: BedDouble, label: "Rehab & AYUSH", value: "Integrated wellness" },
  { icon: Users, label: "Patient-First Care", value: "All age groups" },
];

export default function Home() {
  return (
    <>
      <HeroSlider />

      <section className="trust-strip-section" aria-label="Hospital highlights">
        <div className="container trust-strip-grid">
          {hospitalHighlights.map(({ icon: Icon, label, value }) => (
            <div className="trust-stat" key={label}>
              <span className="trust-stat-icon">
                <Icon size={20} />
              </span>
              <div>
                <strong>{label}</strong>
                <small>{value}</small>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section intro-section">
        <div className="container intro-grid">
          <div className="image-stack">
            <div className="image-main">
              <Image
                src="/images/doctor-consultation.jpg"
                alt="Doctor consulting with patients at K.S. Memorial Hospital"
                fill
                sizes="(max-width: 800px) 100vw, 45vw"
              />
            </div>
            <div className="experience-chip">
              <HeartHandshake size={24} />
              <span>
                <strong>Compassion &amp; Clinical Care</strong>
                in every consultation
              </span>
            </div>
          </div>
          <div className="section-copy">
            <span className="eyebrow">Welcome to K.S. Memorial Hospital</span>
            <h2>Modern hospital care, grounded in human connection.</h2>
            <p className="lead">
              We bring medical care, holistic AYUSH wellness and rehabilitation services
              together so patients and families receive coordinated support in one place.
            </p>
            <p>
              Our multidisciplinary hospital team supports health promotion, functional
              recovery, communication development, hearing health and preventive care across
              all age groups.
            </p>
            <ul className="check-list">
              <li>
                <Check size={18} /> Qualified practitioners &amp; ethical healthcare
              </li>
              <li>
                <Check size={18} /> Dedicated OPD, rehabilitation &amp; AYUSH units
              </li>
              <li>
                <Check size={18} /> Respect for patient privacy, safety and dignity
              </li>
            </ul>
            <Link className="text-link" href="/about">
              Get to know our hospital <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section services-section">
        <div className="container">
          <div className="section-heading split-heading">
            <div>
              <span className="eyebrow">Clinical departments</span>
              <h2>Specialised departments. One caring hospital team.</h2>
            </div>
            <p>
              From AYUSH treatment to physiotherapy, speech therapy and hearing care,
              explore departments designed around patient recovery.
            </p>
          </div>
          <div className="service-grid">
            {services.map((item) => (
              <ServiceCard key={item.title} {...item} />
            ))}
          </div>
          <div className="center-action">
            <Link className="btn btn-outline" href="/services">
              View all departments <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section ayush-feature">
        <div className="container ayush-panel">
          <div className="ayush-image">
            <Image
              src="/images/panchakarma.jpg"
              alt="Traditional Panchakarma therapy"
              fill
              sizes="(max-width: 800px) 100vw, 50vw"
            />
          </div>
          <div className="ayush-copy">
            <span className="eyebrow eyebrow-gold">AYUSH &amp; natural wellness</span>
            <h2>Traditional wisdom, thoughtfully delivered.</h2>
            <p>
              Our AYUSH department supports preventive care, chronic wellness management and
              balanced living, guided by practitioner availability and clinical standards.
            </p>
            <div className="pill-list">
              <span>Ayurveda</span>
              <span>Yoga &amp; Naturopathy</span>
              <span>Panchakarma</span>
              <span>Lifestyle guidance</span>
            </div>
            <Link className="btn btn-white" href="/ayush">
              Explore AYUSH care <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section why-section">
        <div className="container why-grid">
          <div className="section-copy">
            <span className="eyebrow">Why families trust us</span>
            <h2>Confidence, comfort and continuity of care.</h2>
            <p className="lead">
              A clean, patient-friendly hospital environment in Raebareli designed to make
              every visitor feel heard, respected and supported.
            </p>
            <Link className="btn btn-primary" href="/contact">
              Contact hospital desk <ArrowRight size={17} />
            </Link>
          </div>
          <div className="feature-grid">
            <article>
              <span>
                <Stethoscope size={21} />
              </span>
              <h3>Comprehensive care</h3>
              <p>
                Medical consultation, AYUSH and rehabilitation under one coordinated
                hospital team.
              </p>
            </article>
            <article>
              <span>
                <HeartHandshake size={21} />
              </span>
              <h3>Compassion first</h3>
              <p>
                Respectful attention focused on patient safety, dignity and individual
                recovery.
              </p>
            </article>
            <article>
              <span>
                <Leaf size={21} />
              </span>
              <h3>Holistic wellness</h3>
              <p>
                Traditional AYUSH systems complement prevention and healthier daily living.
              </p>
            </article>
            <article>
              <span>
                <AudioLines size={21} />
              </span>
              <h3>Communication care</h3>
              <p>
                Dedicated support for speech, language, audiology and hearing health needs.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section visit-section">
        <div className="container">
          <div className="section-heading centered">
            <span className="eyebrow">A smoother hospital visit</span>
            <h2>Know what to bring before you arrive.</h2>
            <p>
              Simple preparation helps our hospital team understand your health history and
              guide you faster.
            </p>
          </div>
          <div className="steps">
            <article>
              <span className="step-badge">01</span>
              <h3>Confirm OPD availability</h3>
              <p>
                Call our 24-hour desk before your visit to confirm doctor and department
                hours.
              </p>
            </article>
            <article>
              <span className="step-badge">02</span>
              <h3>Bring medical records</h3>
              <p>Carry previous reports, prescriptions and identification if required.</p>
            </article>
            <article>
              <span className="step-badge">03</span>
              <h3>Meet your care team</h3>
              <p>
                Discuss your concerns clearly and follow the clinician’s treatment plan.
              </p>
            </article>
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}

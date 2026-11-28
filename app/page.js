import Image from "next/image";
import Link from "next/link";
import { Activity, ArrowUpRight, AudioLines, CalendarCheck, Check, Clock3, Ear, HeartHandshake, Leaf, MapPin, PhoneCall, ShieldCheck, Sparkles, Stethoscope } from "lucide-react";
import ServiceCard from "@/components/ServiceCard";
import CTA from "@/components/CTA";

const services = [
  { image: "/images/ayush-clinic.jpg", icon: Leaf, title: "AYUSH & Ayurveda", text: "Traditional healthcare, preventive guidance and natural wellness delivered with individual attention.", href: "/ayush" },
  { image: "/images/physiotherapy.jpg", icon: Activity, title: "Physiotherapy & Rehab", text: "Support for pain management, mobility, strength, post-surgical recovery and rehabilitation." },
  { image: "/images/audiology.jpg", icon: Ear, title: "Audiology & Hearing Care", text: "Hearing assessment, hearing-aid support, tinnitus care, balance assessment and evaluation." },
];

export default function Home() {
  return (
    <>
      <section className="home-hero">
        <Image src="/images/hospital-evening.jpg" alt="K.S. Memorial Hospital building" fill priority sizes="100vw" />
        <div className="hero-shade" />
        <div className="container hero-content">
          <div className="hero-copy">
            <span className="hero-kicker"><Sparkles size={16} /> Healthcare · Wellness · Rehabilitation</span>
            <h1>Care that sees the <em>whole person.</em></h1>
            <p>Comprehensive healthcare and rehabilitation rooted in compassion, professional guidance and holistic well-being.</p>
            <div className="hero-actions"><Link className="btn btn-primary" href="/contact#appointment"><CalendarCheck size={19} /> Book appointment</Link><a className="btn btn-glass" href="tel:+919971112055"><PhoneCall size={19} /> Call now</a></div>
            <div className="hero-trust"><span><ShieldCheck /> Patient-centred care</span><span><Clock3 /> Open 24 hours</span></div>
          </div>
          <aside className="hero-card glass-card">
            <span className="live-dot"><i /> Hospital open now</span>
            <h2>Planning a visit?</h2>
            <p>Call our hospital team to confirm consultation and service availability.</p>
            <div className="mini-info"><PhoneCall /><span><small>24-hour phone</small><a href="tel:+919971112055">+91 99711 12055</a></span></div>
            <div className="mini-info"><MapPin /><span><small>Hospital location</small><b>Pyarepur, Raebareli</b></span></div>
            <Link href="/patients">Prepare for your visit <ArrowUpRight size={17} /></Link>
          </aside>
        </div>
        <div className="hero-bottom"><div className="container quick-strip"><span>Care for every step</span><b>AYUSH Treatment</b><b>Rehabilitation</b><b>Speech & Hearing</b><b>Wellness Support</b></div></div>
      </section>

      <section className="section intro-section">
        <div className="container intro-grid">
          <div className="image-stack"><div className="image-main"><Image src="/images/doctor-consultation.jpg" alt="Doctor consulting with patients at K.S. Memorial Hospital" fill sizes="(max-width: 800px) 100vw, 45vw" /></div><div className="experience-chip"><HeartHandshake /><span><strong>Compassion</strong> in every interaction</span></div></div>
          <div className="section-copy"><span className="eyebrow">Welcome to K.S. Memorial Hospital</span><h2>Modern care, grounded in human connection.</h2><p className="lead">We bring healthcare, holistic wellness and rehabilitation services together so patients and families can find thoughtful support in one place.</p><p>Our multidisciplinary approach supports health promotion, functional recovery, communication development, hearing health and healthier lifestyles across age groups.</p><ul className="check-list"><li><Check /> Ethical and accessible healthcare</li><li><Check /> Respect for privacy and dignity</li><li><Check /> Professional, patient-focused guidance</li></ul><Link className="text-link" href="/about">Get to know our hospital <ArrowUpRight size={18} /></Link></div>
        </div>
      </section>

      <section className="section services-section">
        <div className="container"><div className="section-heading split-heading"><div><span className="eyebrow">Our care ecosystem</span><h2>Specialised support. One caring team.</h2></div><p>From traditional wellness to rehabilitation and hearing health, explore services designed around individual needs.</p></div><div className="service-grid">{services.map((item) => <ServiceCard key={item.title} {...item} />)}</div><div className="center-action"><Link className="btn btn-outline" href="/services">View all services</Link></div></div>
      </section>

      <section className="section ayush-feature">
        <div className="container ayush-panel">
          <div className="ayush-image"><Image src="/images/panchakarma.jpg" alt="Traditional Panchakarma therapy" fill sizes="(max-width: 800px) 100vw, 50vw" /></div>
          <div className="ayush-copy"><span className="eyebrow eyebrow-gold">AYUSH & natural wellness</span><h2>Traditional wisdom, thoughtfully delivered.</h2><p>Our AYUSH approach supports preventive care, balanced living and holistic well-being, guided by practitioner availability and professional standards.</p><div className="pill-list"><span>Ayurveda</span><span>Yoga & Naturopathy</span><span>Panchakarma</span><span>Lifestyle guidance</span></div><Link className="btn btn-white" href="/ayush">Explore AYUSH care</Link></div>
        </div>
      </section>

      <section className="section why-section"><div className="container why-grid"><div className="section-copy"><span className="eyebrow">Why choose us</span><h2>Confidence, comfort and continuity of care.</h2><p className="lead">A professional hospital environment designed to make every patient feel heard, respected and supported.</p><Link className="btn btn-primary" href="/contact">Contact our team</Link></div><div className="feature-grid"><article><span><Stethoscope /></span><h3>Comprehensive care</h3><p>Healthcare and rehabilitation services under one coordinated approach.</p></article><article><span><HeartHandshake /></span><h3>Compassion first</h3><p>Respectful attention focused on safety, dignity and individual needs.</p></article><article><span><Leaf /></span><h3>Holistic wellness</h3><p>Traditional health systems complement prevention and healthier living.</p></article><article><span><AudioLines /></span><h3>Communication care</h3><p>Support for speech, language, audiology and hearing health needs.</p></article></div></div></section>

      <section className="section visit-section"><div className="container"><div className="section-heading centered"><span className="eyebrow">A smoother hospital visit</span><h2>Know what to bring before you arrive.</h2><p>Simple preparation helps our team understand your health needs and guide you better.</p></div><div className="steps"><article><span>01</span><h3>Confirm availability</h3><p>Call the hospital before your visit to confirm consultation hours.</p></article><article><span>02</span><h3>Bring your records</h3><p>Carry previous medical reports, prescriptions and identification if required.</p></article><article><span>03</span><h3>Meet your care team</h3><p>Share your concerns and follow the treating professional’s guidance.</p></article></div></div></section>
      <CTA />
    </>
  );
}

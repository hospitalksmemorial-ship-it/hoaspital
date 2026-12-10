import Image from "next/image";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  AudioLines,
  CalendarCheck,
  Check,
  Ear,
  HeartHandshake,
  Leaf,
  PhoneCall,
  Stethoscope,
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

const quickLinks = [
  {
    icon: CalendarCheck,
    title: "OPD Appointment",
    subtitle: "Request consultation via WhatsApp",
    href: "/contact#appointment",
  },
  {
    icon: Leaf,
    title: "AYUSH & Ayurveda",
    subtitle: "Panchakarma & natural wellness",
    href: "/ayush",
  },
  {
    icon: Activity,
    title: "Physiotherapy & Rehab",
    subtitle: "Mobility, pain & recovery care",
    href: "/services",
  },
  {
    icon: PhoneCall,
    title: "24×7 Helpline Desk",
    subtitle: "+91 99711 12055",
    href: "tel:+919971112055",
    external: true,
  },
];

const opdDirectory = [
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
    href: "/services",
  },
  {
    dept: "Audiology & Hearing Care",
    focus: "Pure tone audiometry, hearing-aid evaluation & tinnitus care",
    availability: "OPD Hours",
    href: "/services",
  },
  {
    dept: "Speech & Language Therapy",
    focus: "Child & adult speech, fluency and communication development",
    availability: "OPD Hours",
    href: "/services",
  },
  {
    dept: "Counselling & Wellness",
    focus: "Individual & family mental wellness and lifestyle guidance",
    availability: "By Appointment",
    href: "/services",
  },
];

export default function Home() {
  return (
    <>
      <HeroSlider />

      <section className="portal-quick-section" aria-label="Quick hospital services">
        <div className="container portal-quick-grid">
          {quickLinks.map(({ icon: Icon, title, subtitle, href, external }) =>
            external ? (
              <a className="portal-quick-card" key={title} href={href}>
                <span className="portal-quick-icon">
                  <Icon size={21} />
                </span>
                <div>
                  <strong>{title}</strong>
                  <small className="nowrap-num">{subtitle}</small>
                </div>
                <ArrowRight size={16} className="portal-quick-arrow" />
              </a>
            ) : (
              <Link className="portal-quick-card" key={title} href={href}>
                <span className="portal-quick-icon">
                  <Icon size={21} />
                </span>
                <div>
                  <strong>{title}</strong>
                  <small>{subtitle}</small>
                </div>
                <ArrowRight size={16} className="portal-quick-arrow" />
              </Link>
            )
          )}
        </div>
      </section>

      <section className="section intro-section">
        <div className="container intro-grid">
          <div className="hospital-photo-frame">
            <div className="image-main">
              <Image
                src="/images/doctor-consultation.jpg"
                alt="Doctor consulting with patients at K.S. Memorial Hospital"
                fill
                sizes="(max-width: 800px) 100vw, 45vw"
              />
            </div>
            <div className="photo-caption-bar">
              <HeartHandshake size={18} />
              <span>Patient-Centered OPD Consultation · K.S. Memorial Hospital, Raebareli</span>
            </div>
          </div>

          <div className="section-copy">
            <span className="section-tag">About K.S. Memorial Hospital</span>
            <h2>Comprehensive Healthcare, AYUSH &amp; Rehabilitation in Raebareli.</h2>
            <p className="lead">
              K.S. Memorial Hospital for Health and Rehab Science (AYUSH) brings medical
              consultation, traditional AYUSH care and rehabilitation services together for
              patients and families.
            </p>
            <p>
              Located in Gram Pyarepur, Post Harchandpur, Raebareli, our hospital supports
              health promotion, functional recovery, speech and hearing care, and preventive
              wellness across all age groups.
            </p>
            <ul className="check-list">
              <li>
                <Check size={17} /> Qualified practitioners &amp; ethical clinical care
              </li>
              <li>
                <Check size={17} /> Dedicated OPD, physiotherapy, audiology &amp; AYUSH units
              </li>
              <li>
                <Check size={17} /> Clean, accessible care with respect for patient dignity
              </li>
            </ul>
            <Link className="text-link" href="/about">
              Read more about our hospital <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section opd-directory-section" aria-label="OPD Department Directory">
        <div className="container">
          <div className="section-heading split-heading">
            <div>
              <span className="section-tag">Hospital OPD Directory</span>
              <h2>Departments &amp; Available Services</h2>
            </div>
            <p>
              Call our 24×7 desk at <a href="tel:+919971112055" className="inline-phone nowrap-num">+91 99711 12055</a> before visiting to confirm specialist OPD timing.
            </p>
          </div>

          <div className="opd-table-wrap">
            <table className="opd-table">
              <thead>
                <tr>
                  <th>Department</th>
                  <th>Key Services &amp; Care</th>
                  <th>Availability</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {opdDirectory.map((row) => (
                  <tr key={row.dept}>
                    <td data-label="Department">
                      <strong>{row.dept}</strong>
                    </td>
                    <td data-label="Key Services">{row.focus}</td>
                    <td data-label="Availability">
                      <span className="opd-status-pill">{row.availability}</span>
                    </td>
                    <td data-label="Action">
                      <Link href={row.href} className="table-action-link">
                        View / Book <ArrowRight size={14} />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section services-section">
        <div className="container">
          <div className="section-heading split-heading">
            <div>
              <span className="section-tag">Hospital Departments</span>
              <h2>Clinical &amp; Rehabilitation Departments</h2>
            </div>
            <p>
              Explore specialised hospital departments supporting medical consultation,
              AYUSH treatment, physiotherapy, speech therapy and hearing care.
            </p>
          </div>
          <div className="service-grid">
            {services.map((item) => (
              <ServiceCard key={item.title} {...item} />
            ))}
          </div>
          <div className="center-action">
            <Link className="btn btn-primary" href="/services">
              View All Hospital Departments <ArrowRight size={17} />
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
            <span className="section-tag ayush-tag">AYUSH &amp; Natural Wellness Wing</span>
            <h2>Traditional AYUSH Healthcare &amp; Panchakarma</h2>
            <p>
              Our AYUSH department supports preventive care, chronic wellness management and
              balanced living, guided by practitioner availability and clinical standards.
            </p>
            <div className="pill-list">
              <span>Ayurveda</span>
              <span>Yoga &amp; Naturopathy</span>
              <span>Panchakarma</span>
              <span>Lifestyle Guidance</span>
            </div>
            <Link className="btn btn-primary" href="/ayush">
              Explore AYUSH Department <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section why-section">
        <div className="container why-grid">
          <div className="section-copy">
            <span className="section-tag">Patient Care Standards</span>
            <h2>Reliable Hospital Care for Every Family</h2>
            <p className="lead">
              A clean, patient-friendly hospital environment in Raebareli designed to make
              every visitor feel heard, respected and properly guided.
            </p>
            <Link className="btn btn-outline" href="/contact">
              Contact Hospital Desk <ArrowRight size={17} />
            </Link>
          </div>
          <div className="feature-grid">
            <article>
              <span>
                <Stethoscope size={20} />
              </span>
              <h3>Comprehensive Care</h3>
              <p>
                Medical consultation, AYUSH and rehabilitation under one coordinated
                hospital team.
              </p>
            </article>
            <article>
              <span>
                <HeartHandshake size={20} />
              </span>
              <h3>Compassion First</h3>
              <p>
                Respectful attention focused on patient safety, dignity and individual
                recovery.
              </p>
            </article>
            <article>
              <span>
                <Leaf size={20} />
              </span>
              <h3>Holistic Wellness</h3>
              <p>
                Traditional AYUSH systems complement prevention and healthier daily living.
              </p>
            </article>
            <article>
              <span>
                <AudioLines size={20} />
              </span>
              <h3>Communication Care</h3>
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
            <span className="section-tag">Patient Visit Guidelines</span>
            <h2>Before Visiting the Hospital</h2>
            <p>
              Simple preparation helps our hospital desk register your visit and guide you
              to the right department quickly.
            </p>
          </div>
          <div className="steps">
            <article>
              <span className="step-badge">Step 01</span>
              <h3>Confirm OPD Availability</h3>
              <p>
                Call our 24-hour desk (<span className="nowrap-num">+91 99711 12055</span>) before your visit to confirm doctor
                and department hours.
              </p>
            </article>
            <article>
              <span className="step-badge">Step 02</span>
              <h3>Bring Medical Records</h3>
              <p>Carry previous reports, prescriptions and identification if required.</p>
            </article>
            <article>
              <span className="step-badge">Step 03</span>
              <h3>Consult Your Care Team</h3>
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

import Link from "next/link";
import { Clock3, Mail, MapPin, Phone } from "lucide-react";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-lead">
          <Logo light />
          <p>
            K.S. Memorial Hospital for Health and Rehab Science (AYUSH) provides accessible
            medical consultation, AYUSH wellness, physiotherapy, audiology and speech
            rehabilitation services in Raebareli.
          </p>
          <div className="footer-hours-tag">
            <Clock3 size={15} /> Open 24 Hours · 7 Days a Week
          </div>
        </div>

        <div className="footer-col">
          <h3>Hospital Links</h3>
          <Link href="/">Home</Link>
          <Link href="/about">About Hospital</Link>
          <Link href="/services">Departments &amp; Services</Link>
          <Link href="/ayush">AYUSH &amp; Ayurveda</Link>
          <Link href="/patients">Patient Corner</Link>
          <Link href="/gallery">Hospital Gallery</Link>
          <Link href="/contact#appointment">OPD Appointment</Link>
        </div>

        <div className="footer-col">
          <h3>Address &amp; Helpline</h3>
          <p>
            <MapPin size={16} />
            <span>
              Gram Pyarepur, Post Harchandpur, Tehsil Sadar, Raebareli, Uttar Pradesh - 229303
            </span>
          </p>
          <a href="tel:+919971112055">
            <Phone size={16} /> +91 99711 12055 (24×7 Helpline)
          </a>
          <a href="mailto:ksmemorialhospitaltrust@gmail.com">
            <Mail size={16} /> ksmemorialhospitaltrust@gmail.com
          </a>
        </div>
      </div>

      <div className="footer-bottom-bar">
        <div className="container footer-bottom">
          <span>
            © {new Date().getFullYear()} K.S. Memorial Hospital for Health &amp; Rehab Science (AYUSH), Raebareli.
          </span>
          <span>Care · Cure · Rehabilitation</span>
        </div>
      </div>
    </footer>
  );
}

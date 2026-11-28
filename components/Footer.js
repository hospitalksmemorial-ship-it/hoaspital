import Link from "next/link";
import { Clock3, Mail, MapPin, Phone } from "lucide-react";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-glass">
        <div className="footer-lead">
          <Logo light />
          <p>
            Compassionate healthcare, holistic AYUSH wellness and multidisciplinary
            rehabilitation for every stage of life.
          </p>
          <span className="footer-tag">Your health, our priority.</span>
        </div>

        <div className="footer-col">
          <h3>Explore</h3>
          <Link href="/about">About the hospital</Link>
          <Link href="/services">Healthcare services</Link>
          <Link href="/ayush">AYUSH wellness</Link>
          <Link href="/patients">Patient corner</Link>
          <Link href="/gallery">Campus gallery</Link>
          <Link href="/contact#appointment">Book appointment</Link>
        </div>

        <div className="footer-col">
          <h3>Visit us</h3>
          <p>
            <MapPin size={17} />
            <span>Gram Pyarepur, Post Harchandpur, Tehsil Sadar, Raebareli, UP 229303</span>
          </p>
          <a href="tel:+919971112055">
            <Phone size={17} /> +91 99711 12055
          </a>
          <a href="mailto:ksmemorialhospitaltrust@gmail.com">
            <Mail size={17} /> ksmemorialhospitaltrust@gmail.com
          </a>
          <p>
            <Clock3 size={17} /> Open 24 hours · 7 days a week
          </p>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} K.S. Memorial Hospital for Health &amp; Rehab Science.</span>
        <span>Care · Cure · Rehabilitation</span>
      </div>
    </footer>
  );
}

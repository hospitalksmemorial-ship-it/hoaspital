import Link from "next/link";
import { CalendarCheck, PhoneCall } from "lucide-react";

export default function CTA() {
  return (
    <section className="section cta-section">
      <div className="container cta-panel">
        <div>
          <span className="section-tag cta-tag">24×7 Hospital Assistance</span>
          <h2>Need OPD Timing or Appointment Support?</h2>
          <p>
            Speak with our hospital helpdesk for consultation availability, department
            information and patient guidance.
          </p>
        </div>
        <div className="cta-actions">
          <a className="btn btn-white" href="tel:+919971112055">
            <PhoneCall size={18} /> Call +91 99711 12055
          </a>
          <Link className="btn btn-outline-light" href="/contact#appointment">
            <CalendarCheck size={18} /> Book OPD Appointment
          </Link>
        </div>
      </div>
    </section>
  );
}

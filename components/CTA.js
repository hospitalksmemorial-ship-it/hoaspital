import Link from "next/link";
import { CalendarCheck, PhoneCall } from "lucide-react";

export default function CTA() {
  return (
    <section className="section cta-section">
      <div className="container cta-panel">
        <div><span className="eyebrow eyebrow-light">Here when you need us</span><h2>Let us help you plan your visit.</h2><p>Speak with our hospital team for consultation availability, service information and patient guidance.</p></div>
        <div className="cta-actions"><a className="btn btn-white" href="tel:+919971112055"><PhoneCall size={19} /> Call hospital</a><Link className="btn btn-outline-light" href="/contact#appointment"><CalendarCheck size={19} /> Book appointment</Link></div>
      </div>
    </section>
  );
}

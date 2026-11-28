import Link from "next/link";
import { CalendarCheck, Phone } from "lucide-react";

export default function EmergencyDock() {
  return (
    <div className="mobile-dock" aria-label="Quick hospital actions">
      <a href="tel:+919971112055">
        <Phone size={18} />
        <span>24×7 Helpline</span>
      </a>
      <Link href="/contact#appointment">
        <CalendarCheck size={18} />
        <span>Book OPD</span>
      </Link>
    </div>
  );
}

import { CalendarCheck, Phone } from "lucide-react";

export default function EmergencyDock() {
  return (
    <div className="mobile-dock" aria-label="Quick contact actions">
      <a href="tel:+919971112055"><Phone size={19} /> Call now</a>
      <a href="/contact#appointment"><CalendarCheck size={19} /> Appointment</a>
    </div>
  );
}

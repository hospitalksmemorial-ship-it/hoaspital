"use client";

import { CheckCircle2 } from "lucide-react";
import { useState } from "react";

export default function AppointmentForm() {
  const [sent, setSent] = useState(false);
  if (sent) return <div className="form-success"><CheckCircle2 /><h3>Request noted</h3><p>Please call <a href="tel:+919971112055">+91 99711 12055</a> to confirm your consultation time.</p></div>;
  return (
    <form className="appointment-form" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
      <div className="field-row"><label>Full name<input required name="name" placeholder="Patient name" /></label><label>Phone number<input required name="phone" type="tel" placeholder="10-digit number" /></label></div>
      <div className="field-row"><label>Service<select name="service" defaultValue=""><option value="" disabled>Select a service</option><option>AYUSH / Ayurveda</option><option>Physiotherapy & Rehabilitation</option><option>Audiology & Hearing Care</option><option>Speech & Language Therapy</option><option>Counselling & Mental Wellness</option><option>General consultation</option></select></label><label>Preferred date<input name="date" type="date" /></label></div>
      <label>Message<textarea name="message" rows="4" placeholder="Tell us how we can help" /></label>
      <button className="btn btn-primary" type="submit">Request appointment</button>
      <small>This form records a request only. Appointment availability must be confirmed by phone.</small>
    </form>
  );
}

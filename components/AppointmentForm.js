"use client";

import { CheckCircle2, MessageCircle } from "lucide-react";
import { useState } from "react";

const WHATSAPP_NUMBER = "919971112055";

export default function AppointmentForm() {
  const [whatsappUrl, setWhatsappUrl] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const name = String(form.get("name") || "").trim();
    const phone = String(form.get("phone") || "").trim();
    const service = String(form.get("service") || "").trim() || "General consultation";
    const date = String(form.get("date") || "").trim() || "Flexible";
    const message = String(form.get("message") || "").trim() || "N/A";

    const text = [
      "*New OPD Appointment Request*",
      "*Hospital:* K.S. Memorial Hospital, Raebareli",
      `*Patient Name:* ${name}`,
      `*Phone Number:* ${phone}`,
      `*Department / Service:* ${service}`,
      `*Preferred Date:* ${date}`,
      `*Message:* ${message}`,
    ].join("\n");

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
    setWhatsappUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  if (whatsappUrl) {
    return (
      <div className="form-success">
        <CheckCircle2 />
        <h3>Opening WhatsApp…</h3>
        <p>
          Your appointment details are ready to send to{" "}
          <strong>K.S. Memorial Hospital (+91 99711 12055)</strong> on WhatsApp.
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", justifyContent: "center", marginTop: "14px" }}>
          <a className="btn btn-primary" href={whatsappUrl} target="_blank" rel="noopener noreferrer">
            <MessageCircle size={18} /> Send on WhatsApp
          </a>
          <button type="button" className="btn btn-outline" onClick={() => setWhatsappUrl("")}>
            Edit details
          </button>
        </div>
      </div>
    );
  }

  return (
    <form className="appointment-form" onSubmit={handleSubmit}>
      <div className="field-row">
        <label>
          Full name
          <input required name="name" placeholder="Patient name" />
        </label>
        <label>
          Phone number
          <input required name="phone" type="tel" placeholder="10-digit mobile number" />
        </label>
      </div>
      <div className="field-row">
        <label>
          Department / Service
          <select required name="service" defaultValue="">
            <option value="" disabled>Select a department</option>
            <option>AYUSH / Ayurveda</option>
            <option>Physiotherapy &amp; Rehabilitation</option>
            <option>Audiology &amp; Hearing Care</option>
            <option>Speech &amp; Language Therapy</option>
            <option>Counselling &amp; Mental Wellness</option>
            <option>General consultation</option>
          </select>
        </label>
        <label>
          Preferred date
          <input name="date" type="date" />
        </label>
      </div>
      <label>
        Message
        <textarea name="message" rows="4" placeholder="Symptoms, preferred timing, or how we can help" />
      </label>
      <button className="btn btn-primary" type="submit">
        <MessageCircle size={18} /> Book Appointment on WhatsApp
      </button>
      <small>Submitting opens WhatsApp directly with your details to +91 99711 12055.</small>
    </form>
  );
}

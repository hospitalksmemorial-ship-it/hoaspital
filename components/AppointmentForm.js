"use client";

import { CheckCircle2, MessageCircle } from "lucide-react";
import { useState } from "react";

const WHATSAPP_NUMBER = "919971112055";

export default function AppointmentForm() {
  const [submitted, setSubmitted] = useState(null);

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

    const url = `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(text)}`;
    setSubmitted({ url, name, phone, service, date, message });
    window.location.assign(url);
  };

  if (submitted) {
    return (
      <div className="form-success">
        <CheckCircle2 style={{ color: "#128C7E" }} />
        <h3>Redirecting to WhatsApp…</h3>
        <p>
          If WhatsApp did not open automatically, tap the green button below to send your appointment details to{" "}
          <strong>+91 99711 12055</strong>.
        </p>
        <div
          style={{
            width: "100%",
            maxWidth: "420px",
            textAlign: "left",
            background: "#f2fbf7",
            border: "1px solid #ccebd9",
            borderRadius: "14px",
            padding: "14px 16px",
            margin: "12px 0 18px",
            fontSize: "0.86rem",
            color: "#1b3a32",
            lineHeight: 1.55,
          }}
        >
          <div><strong>Patient:</strong> {submitted.name}</div>
          <div><strong>Phone:</strong> {submitted.phone}</div>
          <div><strong>Service:</strong> {submitted.service}</div>
          <div><strong>Date:</strong> {submitted.date}</div>
          <div><strong>Message:</strong> {submitted.message}</div>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", justifyContent: "center" }}>
          <a
            className="btn"
            href={submitted.url}
            style={{
              background: "linear-gradient(135deg, #25D366, #128C7E)",
              color: "#fff",
              boxShadow: "0 12px 26px rgba(18, 140, 126, 0.28)",
            }}
          >
            <MessageCircle size={19} /> Open WhatsApp &amp; Send
          </a>
          <button type="button" className="btn btn-outline" onClick={() => setSubmitted(null)}>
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
      <button
        className="btn"
        type="submit"
        style={{
          background: "linear-gradient(135deg, #25D366, #128C7E)",
          color: "#fff",
          boxShadow: "0 12px 26px rgba(18, 140, 126, 0.28)",
        }}
      >
        <MessageCircle size={19} /> Send Appointment on WhatsApp
      </button>
      <small>Tap above to send your details directly to K.S. Memorial Hospital on WhatsApp (+91 99711 12055).</small>
    </form>
  );
}

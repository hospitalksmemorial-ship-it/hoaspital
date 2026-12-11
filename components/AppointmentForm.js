"use client";

import { CheckCircle2, MessageCircle } from "lucide-react";
import { useState } from "react";
import { translations, useLanguage } from "./LanguageProvider";

const WHATSAPP_NUMBER = "919971112055";

export default function AppointmentForm() {
  const [submitted, setSubmitted] = useState(null);
  const today = new Date().toISOString().split("T")[0];
  const { lang } = useLanguage();
  const t = translations[lang].form;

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
        <CheckCircle2 className="form-success-icon" />
        <h3>{t.redirectTitle}</h3>
        <p>
          {t.redirectDesc} <strong className="nowrap-num">+91 99711 12055</strong>.
        </p>
        <div className="form-summary">
          <div>
            <strong>{t.name}:</strong> {submitted.name}
          </div>
          <div>
            <strong>{t.phone}:</strong> {submitted.phone}
          </div>
          <div>
            <strong>{t.service}:</strong> {submitted.service}
          </div>
          <div>
            <strong>{t.date}:</strong> {submitted.date}
          </div>
          <div>
            <strong>{t.message}:</strong> {submitted.message}
          </div>
        </div>
        <div className="form-success-actions">
          <a className="btn btn-whatsapp" href={submitted.url}>
            <MessageCircle size={19} /> {t.openBtn}
          </a>
          <button
            type="button"
            className="btn btn-outline"
            onClick={() => setSubmitted(null)}
          >
            {t.editBtn}
          </button>
        </div>
      </div>
    );
  }

  return (
    <form className="appointment-form" onSubmit={handleSubmit}>
      <div className="field-row">
        <label>
          {t.name}
          <input required name="name" placeholder={t.namePlaceholder} autoComplete="name" />
        </label>
        <label>
          {t.phone}
          <input
            required
            name="phone"
            type="tel"
            placeholder={t.phonePlaceholder}
            autoComplete="tel"
          />
        </label>
      </div>
      <div className="field-row">
        <label>
          {t.service}
          <select required name="service" defaultValue="">
            <option value="" disabled>
              {t.servicePlaceholder}
            </option>
            <option>AYUSH / Ayurveda</option>
            <option>Physiotherapy &amp; Rehabilitation</option>
            <option>Audiology &amp; Hearing Care</option>
            <option>Speech &amp; Language Therapy</option>
            <option>Counselling &amp; Mental Wellness</option>
            <option>General consultation</option>
          </select>
        </label>
        <label>
          {t.date}
          <input name="date" type="date" min={today} />
        </label>
      </div>
      <label>
        {t.message}
        <textarea name="message" rows="4" placeholder={t.messagePlaceholder} />
      </label>
      <button className="btn btn-whatsapp" type="submit">
        <MessageCircle size={19} /> {t.submit}
      </button>
      <small>{t.hint}</small>
    </form>
  );
}

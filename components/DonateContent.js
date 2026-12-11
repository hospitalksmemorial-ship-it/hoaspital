"use client";

import { CheckCircle2, HeartHandshake, Leaf, Mail, MessageCircle, Phone, ShieldCheck, Stethoscope } from "lucide-react";
import { useState } from "react";
import PageHero from "@/components/PageHero";
import { translations, useLanguage } from "@/components/LanguageProvider";

const WHATSAPP_NUMBER = "919971112055";
const PRESET_AMOUNTS = [500, 1100, 2100, 5100];
const causeIcons = [HeartHandshake, Leaf, Stethoscope];

export default function DonateContent() {
  const { lang } = useLanguage();
  const t = translations[lang].donate;
  const [selectedAmount, setSelectedAmount] = useState(1100);
  const [customAmount, setCustomAmount] = useState("");
  const [submitted, setSubmitted] = useState(null);

  const finalAmount = customAmount.trim() ? Number(customAmount) : selectedAmount;

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const name = String(form.get("name") || "").trim();
    const phone = String(form.get("phone") || "").trim();
    const purpose = String(form.get("purpose") || "").trim();
    const note = String(form.get("note") || "").trim() || "N/A";
    const amountDisplay = finalAmount > 0 ? `₹${finalAmount.toLocaleString("en-IN")}` : "₹1,100";

    const text = [
      "*Hospital Trust Donation Request*",
      "*Trust:* K.S. Memorial Hospital Trust, Raebareli",
      `*Donor Name:* ${name}`,
      `*Mobile Number:* ${phone}`,
      `*Donation Amount:* ${amountDisplay}`,
      `*Purpose:* ${purpose}`,
      `*Note:* ${note}`,
      "Please share official Hospital Trust UPI / Bank details and receipt.",
    ].join("\n");

    const url = `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(text)}`;
    setSubmitted({ url, name, phone, purpose, amountDisplay, note });
    window.location.assign(url);
  };

  return (
    <>
      <PageHero
        eyebrow={t.eyebrow}
        title={t.heroTitle}
        text={t.heroText}
        image="/images/hospital-hero-hd.jpg"
      />

      <section className="section donate-section">
        <div className="container donate-grid">
          <div className="donate-info">
            <span className="section-tag">{t.infoTag}</span>
            <h2>{t.infoTitle}</h2>
            <p className="lead">{t.infoLead}</p>

            <div className="donate-causes">
              {t.causes.map((cause, idx) => {
                const Icon = causeIcons[idx];
                return (
                  <article className="donate-cause-card" key={cause.title}>
                    <span className="donate-cause-icon">
                      <Icon size={20} />
                    </span>
                    <div>
                      <h3>{cause.title}</h3>
                      <p>{cause.desc}</p>
                    </div>
                  </article>
                );
              })}
            </div>

            <div className="donate-trust-box">
              <div className="donate-trust-head">
                <ShieldCheck size={20} />
                <strong>{t.trustCardTitle}</strong>
              </div>
              <p>{t.trustCardDesc}</p>
              <div className="donate-trust-links">
                <a href="tel:+919971112055" className="nowrap-num">
                  <Phone size={15} /> +91 99711 12055
                </a>
                <a href="mailto:ksmemorialhospitaltrust@gmail.com">
                  <Mail size={15} /> ksmemorialhospitaltrust@gmail.com
                </a>
              </div>
            </div>
          </div>

          <div className="donate-form-card">
            {submitted ? (
              <div className="form-success">
                <CheckCircle2 className="form-success-icon" />
                <h3>{t.successTitle}</h3>
                <p>{t.successDesc}</p>
                <div className="form-summary">
                  <div>
                    <strong>{t.nameLabel}:</strong> {submitted.name}
                  </div>
                  <div>
                    <strong>{t.phoneLabel}:</strong> {submitted.phone}
                  </div>
                  <div>
                    <strong>{t.amountLabel}:</strong> {submitted.amountDisplay}
                  </div>
                  <div>
                    <strong>{t.purposeLabel}:</strong> {submitted.purpose}
                  </div>
                </div>
                <div className="form-success-actions">
                  <a className="btn btn-whatsapp" href={submitted.url}>
                    <MessageCircle size={18} /> {t.openWhatsapp}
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
            ) : (
              <form className="appointment-form" onSubmit={handleSubmit}>
                <h3>{t.formTitle}</h3>
                <p className="donate-form-sub">{t.formSub}</p>

                <div className="donate-amount-group">
                  <span className="donate-field-label">{t.amountLabel}</span>
                  <div className="donate-amount-grid">
                    {PRESET_AMOUNTS.map((amt) => (
                      <button
                        key={amt}
                        type="button"
                        className={
                          !customAmount && selectedAmount === amt
                            ? "amount-chip is-selected"
                            : "amount-chip"
                        }
                        onClick={() => {
                          setSelectedAmount(amt);
                          setCustomAmount("");
                        }}
                      >
                        ₹{amt.toLocaleString("en-IN")}
                      </button>
                    ))}
                  </div>
                </div>

                <label>
                  {t.customAmountLabel}
                  <input
                    type="number"
                    min="100"
                    placeholder={t.customPlaceholder}
                    value={customAmount}
                    onChange={(e) => setCustomAmount(e.target.value)}
                  />
                </label>

                <label>
                  {t.purposeLabel}
                  <select name="purpose" defaultValue={t.purposes[0]}>
                    {t.purposes.map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                </label>

                <div className="field-row">
                  <label>
                    {t.nameLabel}
                    <input required name="name" placeholder={t.namePlaceholder} />
                  </label>
                  <label>
                    {t.phoneLabel}
                    <input required name="phone" type="tel" placeholder={t.phonePlaceholder} />
                  </label>
                </div>

                <label>
                  {t.noteLabel}
                  <textarea name="note" rows="3" placeholder={t.notePlaceholder} />
                </label>

                <button className="btn btn-whatsapp" type="submit">
                  <MessageCircle size={19} /> {t.submitBtn}
                </button>
                <small>{t.formFoot}</small>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

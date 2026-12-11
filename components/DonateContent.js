"use client";

import Image from "next/image";
import {
  Building2,
  Check,
  CheckCircle2,
  Copy,
  HeartHandshake,
  Leaf,
  Mail,
  MessageCircle,
  Phone,
  QrCode,
  ShieldCheck,
  Smartphone,
  Stethoscope,
} from "lucide-react";
import QRCode from "qrcode";
import { useEffect, useState } from "react";
import PageHero from "@/components/PageHero";
import { translations, useLanguage } from "@/components/LanguageProvider";

const WHATSAPP_NUMBER = "919971112055";
const TRUST_UPI_ID = "8743070001@hdfcbank";
const TRUST_NAME = "K.S Memorial Trust";
const TRUST_BANK = "HDFC BANK";
const TRUST_ACCOUNT = "50100523746880";
const TRUST_IFSC = "HDFC0000922";

const PRESET_AMOUNTS = [500, 1100, 2100, 5100];
const causeIcons = [HeartHandshake, Leaf, Stethoscope];

export default function DonateContent() {
  const { lang } = useLanguage();
  const t = translations[lang].donate;
  const isHi = lang === "hi";

  const [selectedAmount, setSelectedAmount] = useState(1100);
  const [customAmount, setCustomAmount] = useState("");
  const [payMode, setPayMode] = useState("qr"); // "qr" | "bank"
  const [qrDataUrl, setQrDataUrl] = useState("");
  const [copiedField, setCopiedField] = useState("");
  const [submitted, setSubmitted] = useState(null);

  const rawAmount = customAmount.trim() ? Number(customAmount) : selectedAmount;
  const finalAmount = Number.isFinite(rawAmount) && rawAmount > 0 ? Math.round(rawAmount) : 500;
  const amountDisplay = `₹${finalAmount.toLocaleString("en-IN")}`;

  const upiUrl = `upi://pay?pa=${encodeURIComponent(TRUST_UPI_ID)}&pn=${encodeURIComponent(
    TRUST_NAME
  )}&am=${finalAmount}&cu=INR&tn=${encodeURIComponent("Donation to K.S Memorial Trust")}`;

  useEffect(() => {
    let active = true;
    QRCode.toDataURL(upiUrl, {
      width: 240,
      margin: 2,
      color: { dark: "#0a3560", light: "#ffffff" },
    })
      .then((url) => {
        if (active) setQrDataUrl(url);
      })
      .catch(() => {
        if (active) setQrDataUrl("");
      });
    return () => {
      active = false;
    };
  }, [upiUrl]);

  const copyValue = async (key, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(key);
      setTimeout(() => setCopiedField(""), 2000);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const name = String(form.get("name") || "").trim();
    const phone = String(form.get("phone") || "").trim();
    const purpose = String(form.get("purpose") || "").trim();
    const txnId = String(form.get("txnId") || "").trim() || "Paid / Sharing screenshot";
    const note = String(form.get("note") || "").trim() || "N/A";
    const methodLabel = payMode === "qr" ? "QR Code / UPI" : "Bank Account (HDFC)";

    const text = [
      "*Hospital Trust Donation Confirmation*",
      `*Account:* ${TRUST_NAME} (${TRUST_BANK})`,
      `*Donor Name:* ${name}`,
      `*Mobile Number:* ${phone}`,
      `*Donation Amount:* ${amountDisplay}`,
      `*Payment Method:* ${methodLabel}`,
      `*Transaction / UTR Ref:* ${txnId}`,
      `*Purpose:* ${purpose}`,
      `*Note:* ${note}`,
      "Please verify and share my official donation receipt.",
    ].join("\n");

    const url = `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(text)}`;
    setSubmitted({ url, name, phone, purpose, amountDisplay, methodLabel, txnId });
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

            <div className="donate-banner-card">
              <Image
                src="/images/trust-qr-banner.jpg"
                alt="K.S. Memorial Trust Official QR Code and HDFC Bank Details"
                width={960}
                height={440}
                className="donate-banner-img"
              />
            </div>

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
                    <strong>{isHi ? "राशि" : "Amount"}:</strong> {submitted.amountDisplay}
                  </div>
                  <div>
                    <strong>{isHi ? "माध्यम" : "Method"}:</strong> {submitted.methodLabel}
                  </div>
                  <div>
                    <strong>{isHi ? "ट्रांजेक्शन / UTR" : "Txn / UTR"}:</strong> {submitted.txnId}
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
                <p className="donate-form-sub">
                  {isHi
                    ? "1) राशि चुनें, 2) QR कोड या बैंक खाते से दान करें, और 3) नीचे विवरण भरकर WhatsApp पर भेजें।"
                    : "1) Choose amount, 2) Pay via QR Code or Bank Account, and 3) Submit your details on WhatsApp for receipt."}
                </p>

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
                    min="10"
                    placeholder={t.customPlaceholder}
                    value={customAmount}
                    onChange={(e) => setCustomAmount(e.target.value)}
                  />
                </label>

                <div className="donate-method-tabs" role="tablist" aria-label="Payment method">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={payMode === "qr"}
                    className={payMode === "qr" ? "pay-tab is-active" : "pay-tab"}
                    onClick={() => setPayMode("qr")}
                  >
                    <QrCode size={17} />
                    <span>{isHi ? "QR कोड / UPI से दान" : "Pay via QR / UPI"}</span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={payMode === "bank"}
                    className={payMode === "bank" ? "pay-tab is-active" : "pay-tab"}
                    onClick={() => setPayMode("bank")}
                  >
                    <Building2 size={17} />
                    <span>{isHi ? "बैंक खाते से दान" : "Bank Account Transfer"}</span>
                  </button>
                </div>

                {payMode === "qr" ? (
                  <div className="pay-panel-qr">
                    <a
                      href={upiUrl}
                      className="qr-click-box"
                      title={isHi ? "UPI ऐप खोलने के लिए क्लिक करें" : "Tap to open UPI payment app"}
                    >
                      {qrDataUrl && (
                        <img
                          src={qrDataUrl}
                          alt={`UPI QR Code for ${amountDisplay}`}
                          width={210}
                          height={210}
                        />
                      )}
                      <span className="qr-amount-badge">
                        {isHi ? `राशि: ${amountDisplay}` : `Amount: ${amountDisplay}`}
                      </span>
                    </a>
                    <p className="qr-hint">
                      {isHi
                        ? "QR कोड पर क्लिक करें या स्कैन करें — आपका UPI स्कैनर/ऐप (GPay, PhonePe, Paytm) सीधे इस राशि के साथ खुल जाएगा।"
                        : "Tap or scan the QR code — your UPI app / scanner opens directly with this exact amount."}
                    </p>
                    <a href={upiUrl} className="btn btn-primary qr-upi-open-btn">
                      <Smartphone size={18} />
                      {isHi
                        ? `UPI ऐप से ${amountDisplay} दान करें`
                        : `Open UPI Scanner / Pay ${amountDisplay}`}
                    </a>
                    <div className="copy-row">
                      <div>
                        <small>UPI ID</small>
                        <strong>{TRUST_UPI_ID}</strong>
                      </div>
                      <button
                        type="button"
                        className="copy-btn"
                        onClick={() => copyValue("upi", TRUST_UPI_ID)}
                      >
                        {copiedField === "upi" ? <Check size={14} /> : <Copy size={14} />}
                        <span>{copiedField === "upi" ? (isHi ? "कॉपी हुआ" : "Copied") : (isHi ? "कॉपी" : "Copy")}</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="pay-panel-bank">
                    <div className="bank-head">
                      <Building2 size={18} />
                      <strong>{TRUST_BANK} — {TRUST_NAME}</strong>
                    </div>
                    <div className="bank-detail-row">
                      <div>
                        <small>{isHi ? "खाताधारक का नाम" : "Account Holder"}</small>
                        <strong>{TRUST_NAME}</strong>
                      </div>
                    </div>
                    <div className="bank-detail-row">
                      <div>
                        <small>{isHi ? "खाता संख्या (Account No.)" : "Account Number"}</small>
                        <strong className="bank-mono">{TRUST_ACCOUNT}</strong>
                      </div>
                      <button
                        type="button"
                        className="copy-btn"
                        onClick={() => copyValue("acc", TRUST_ACCOUNT)}
                      >
                        {copiedField === "acc" ? <Check size={14} /> : <Copy size={14} />}
                        <span>{copiedField === "acc" ? (isHi ? "कॉपी हुआ" : "Copied") : (isHi ? "कॉपी" : "Copy")}</span>
                      </button>
                    </div>
                    <div className="bank-detail-row">
                      <div>
                        <small>{isHi ? "IFSC कोड" : "IFSC Code"}</small>
                        <strong className="bank-mono">{TRUST_IFSC}</strong>
                      </div>
                      <button
                        type="button"
                        className="copy-btn"
                        onClick={() => copyValue("ifsc", TRUST_IFSC)}
                      >
                        {copiedField === "ifsc" ? <Check size={14} /> : <Copy size={14} />}
                        <span>{copiedField === "ifsc" ? (isHi ? "कॉपी हुआ" : "Copied") : (isHi ? "कॉपी" : "Copy")}</span>
                      </button>
                    </div>
                    <div className="bank-detail-row">
                      <div>
                        <small>{isHi ? "बैंक का नाम" : "Bank Name"}</small>
                        <strong>{TRUST_BANK}</strong>
                      </div>
                    </div>
                  </div>
                )}

                <div className="donate-confirm-divider">
                  <span>
                    {isHi
                      ? "दान करने के बाद नीचे विवरण भरकर WhatsApp पर भेजें"
                      : "After donating, submit your details below on WhatsApp"}
                  </span>
                </div>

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
                  {isHi ? "ट्रांजेक्शन / UTR नंबर (यदि भुगतान कर दिया हो)" : "Transaction / UTR Reference No. (Optional)"}
                  <input
                    name="txnId"
                    placeholder={isHi ? "जैसे UPI Ref / UTR नंबर" : "e.g. UPI Ref or UTR number"}
                  />
                </label>

                <label>
                  {t.noteLabel}
                  <textarea name="note" rows="2" placeholder={t.notePlaceholder} />
                </label>

                <button className="btn btn-whatsapp" type="submit">
                  <MessageCircle size={19} />{" "}
                  {isHi
                    ? `दान विवरण WhatsApp पर भेजें (${amountDisplay})`
                    : `Submit & Send Donation on WhatsApp (${amountDisplay})`}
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

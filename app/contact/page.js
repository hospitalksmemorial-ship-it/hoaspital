import { ArrowUpRight, Clock3, Mail, MapPin, Phone, Route } from "lucide-react";
import PageHero from "@/components/PageHero";
import AppointmentForm from "@/components/AppointmentForm";

export const metadata = { title: "Contact & Appointments" };

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact us"
        title="Reach our hospital team anytime."
        text="Contact us for appointments, healthcare information, rehabilitation services and general enquiries."
        image="/images/hospital-hero-hd.jpg"
      />

      <section className="section contact-section">
        <div className="container contact-grid">
          <div>
            <span className="eyebrow">Visit or call</span>
            <h2>We are here 24 hours a day.</h2>
            <p className="lead">
              For consultation and service availability, please call before arriving.
            </p>
            <div className="contact-cards">
              <a href="tel:+919971112055">
                <span>
                  <Phone size={20} />
                </span>
                <div>
                  <small>Phone</small>
                  <b>+91 99711 12055</b>
                  <em>Tap to call</em>
                </div>
              </a>
              <a href="mailto:ksmemorialhospitaltrust@gmail.com">
                <span>
                  <Mail size={20} />
                </span>
                <div>
                  <small>Email</small>
                  <b>ksmemorialhospitaltrust@gmail.com</b>
                  <em>Send an enquiry</em>
                </div>
              </a>
              <div>
                <span>
                  <Clock3 size={20} />
                </span>
                <div>
                  <small>Working hours</small>
                  <b>24 hours · 7 days</b>
                  <em>Hospital availability</em>
                </div>
              </div>
              <a
                href="https://maps.google.com/?q=Gram+Pyarepur+Post+Harchandpur+Raebareli+229303"
                target="_blank"
                rel="noreferrer"
              >
                <span>
                  <Route size={20} />
                </span>
                <div>
                  <small>Location</small>
                  <b>Pyarepur, Raebareli</b>
                  <em>Open directions</em>
                </div>
              </a>
            </div>
          </div>

          <div className="map-card">
            <div className="map-art">
              <MapPin size={26} />
              <span>K.S. Memorial Hospital</span>
              <small>Gram Pyarepur · Harchandpur · Raebareli</small>
              <a
                className="btn btn-white map-btn"
                href="https://maps.google.com/?q=Gram+Pyarepur+Post+Harchandpur+Raebareli+229303"
                target="_blank"
                rel="noreferrer"
              >
                Open in Google Maps <ArrowUpRight size={16} />
              </a>
            </div>
            <div className="map-address">
              <MapPin size={20} />
              <p>
                Gram Pyarepur, Post Harchandpur, Tehsil Sadar, Raebareli, Uttar Pradesh -
                229303, India
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section appointment-section" id="appointment">
        <div className="container appointment-grid">
          <div>
            <span className="eyebrow">Appointment request</span>
            <h2>Tell us how we can help.</h2>
            <p>
              Share your details and preferred service. For an urgent need or immediate
              confirmation, please call the hospital directly.
            </p>
            <div className="callout">
              <Phone size={20} />
              <span>
                <small>Need a faster response?</small>
                <a href="tel:+919971112055">Call +91 99711 12055</a>
              </span>
            </div>
          </div>
          <AppointmentForm />
        </div>
      </section>
    </>
  );
}

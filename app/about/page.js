import Image from "next/image";
import { Eye, Heart, ShieldCheck, Sparkles, Target, TrendingUp } from "lucide-react";
import PageHero from "@/components/PageHero";
import CTA from "@/components/CTA";

export const metadata = { title: "About Us" };

export default function AboutPage() {
  return <>
    <PageHero eyebrow="About us" title="Care built around people, not just conditions." text="Get to know our purpose, our values and the community-focused approach behind K.S. Memorial Hospital." image="/images/doctor-consultation.jpg" />
    <section className="section"><div className="container intro-grid reverse-mobile"><div className="section-copy"><span className="eyebrow">Who we are</span><h2>Healthcare with a wider view of well-being.</h2><p className="lead">K.S. Memorial Hospital for Health and Rehab Science (AYUSH) is dedicated to comprehensive healthcare and rehabilitation services.</p><p>Located in Pyarepur, Raebareli, our hospital serves individuals and families through accessible, compassionate and patient-focused care. We emphasise holistic wellness, preventive healthcare, rehabilitation, physical well-being, communication development and hearing health.</p><p>Our multidisciplinary service approach aims to address diverse healthcare and rehabilitation needs across different age groups.</p></div><div className="about-photo"><Image src="/images/consultation-family.jpg" alt="Family consultation at K.S. Memorial Hospital" fill sizes="(max-width: 800px) 100vw, 45vw" /></div></div></section>
    <section className="section purpose-section"><div className="container purpose-grid"><article><span><Target /></span><small>Our mission</small><h2>Accessible, ethical and quality care.</h2><p>To deliver healthcare and rehabilitation services that improve the overall health and quality of life of individuals.</p></article><article><span><Eye /></span><small>Our vision</small><h2>A trusted community institution.</h2><p>To be recognised for compassionate care, professional excellence and sustained community well-being.</p></article></div></section>
    <section className="section values-section"><div className="container"><div className="section-heading centered"><span className="eyebrow">What guides us</span><h2>Values you can feel in every interaction.</h2></div><div className="value-grid"><article><Heart /><h3>Compassion & empathy</h3><p>Care begins by listening, understanding and treating each person with warmth.</p></article><article><ShieldCheck /><h3>Safety & dignity</h3><p>We respect patient privacy, confidentiality and personal dignity.</p></article><article><Sparkles /><h3>Professional ethics</h3><p>Healthcare guidance delivered responsibly and within professional standards.</p></article><article><TrendingUp /><h3>Continuous improvement</h3><p>We keep strengthening our systems, service quality and patient experience.</p></article></div></div></section>
    <CTA />
  </>;
}

import { notFound } from "next/navigation";
import ServiceDetailContent from "@/components/ServiceDetailContent";
import { serviceDetails, serviceSlugs } from "@/lib/servicesData";

export function generateStaticParams() {
  return serviceSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = serviceDetails[slug];
  if (!service) return { title: "Service Details" };
  return {
    title: service.en.metaTitle,
    description: service.en.heroText,
  };
}

export default async function ServiceDetailPage({ params }) {
  const { slug } = await params;
  const service = serviceDetails[slug];
  if (!service) {
    notFound();
  }
  return <ServiceDetailContent service={service} />;
}

import type { Metadata } from "next";
import { MaterialIcon } from "@/components/material-icon";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import { notFound } from "next/navigation";
import { services } from "@/lib/services";
import { ServiceIcon } from "@/components/service-icon";
import LinkBehavior from "@/components/link-behavior";
import { MotionReveal } from "@/components/motion-reveal";

export function generateStaticParams() { return services.map((service) => ({ slug: service.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  return service ? { title: service.title, description: service.short } : {};
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) notFound();

  return <main>
    <section className="page-hero"><div className="wrap service-detail-heading"><span className="service-icon service-detail-icon"><ServiceIcon slug={service.slug} size={25}/></span><span className="eyebrow">Dhruv Finserve | Services</span><Typography component="h1" variant="h1">{service.title}</Typography><Typography component="p" variant="body1">{service.description}</Typography></div></section>
    <section className="section"><div className="wrap content-reading"><MotionReveal><div className="service-detail-panel"><Typography component="h2" variant="h5">Questions worth exploring</Typography><ul>{["What are the available options and how do they differ?", "What costs, terms, limitations, or risks should I understand?", "What information should I review before making a decision?"].map((question) => <li key={question}><MaterialIcon name="check" fontSize="small" aria-hidden={true}/> {question}</li>)}</ul><p className="service-disclosure">Any transaction or regulated service is subject to eligibility, product terms, and applicable registrations. This page is general information, not personalized advice.</p></div></MotionReveal><Button component={LinkBehavior} href={`/contact?service=${service.slug}`} variant="contained" color="primary" endIcon={<MaterialIcon name="arrowNext"/>} className="service-detail-cta">Ask us about {service.title}</Button></div></section>
  </main>;
}
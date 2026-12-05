import type { Metadata } from "next";
import { MaterialIcon } from "@/components/material-icon";
import Card from "@mui/material/Card";
import CardActionArea from "@mui/material/CardActionArea";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import { services } from "@/lib/services";
import { ServiceIcon } from "@/components/service-icon";
import { MotionReveal } from "@/components/motion-reveal";
import LinkBehavior from "@/components/link-behavior";

export const metadata: Metadata = { title: "Services", description: "Explore general information about financial services offered by Dhruv Finserve." };

export default function ServicesPage() {
  return <main>
    <section className="page-hero"><div className="wrap"><span className="eyebrow">What we can discuss</span><Typography component="h1" variant="h1">Services shaped around your priorities.</Typography><Typography component="p" variant="body1">Explore general information across protection, planning, investment distribution and borrowing. Availability is subject to verification of the required registrations and authorizations.</Typography></div></section>
    <section className="section"><div className="wrap"><div className="services-grid">{services.map((service, index) => <MotionReveal key={service.slug} delay={index * 0.045}><Card variant="outlined" className="service-material-card"><CardActionArea component={LinkBehavior} href={`/services/${service.slug}`} className="service-card"><CardContent className="service-card-content"><span className="service-icon"><ServiceIcon slug={service.slug}/></span><Typography component="h2" variant="h6">{service.title}</Typography><Typography component="p" variant="body2">{service.short}</Typography><span className="card-link">Explore service <MaterialIcon name="open" fontSize="small"/></span></CardContent></CardActionArea></Card></MotionReveal>)}</div><p className="service-disclosure">These pages provide general information only and are not personalized investment or insurance advice.</p></div></section>
  </main>;
}
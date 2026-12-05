import Link from "next/link";
import { MaterialIcon } from "@/components/material-icon";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardActionArea from "@mui/material/CardActionArea";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import { services } from "@/lib/services";
import { EnquiryForm } from "@/components/enquiry-form";
import { WhatsAppButton } from "@/components/site-shell";
import { ServiceIcon } from "@/components/service-icon";
import { MotionReveal } from "@/components/motion-reveal";
import LinkBehavior from "@/components/link-behavior";
import { brandTagline } from "@/lib/brand";

const principles = [
  { icon: "explore", title: "Start with your priorities", copy: "A conversation shaped around the questions and goals you bring." },
  { icon: "verified", title: "Understand the details", copy: "Plain explanations of terms, options, limitations, and considerations." },
  { icon: "forum", title: "Stay connected", copy: "A responsive point of contact as you explore your next step." },
  { icon: "check", title: "Move at your pace", copy: "Space to review information and make decisions in your own time." },
 ] as const;
export default function Home() {
  return <><main className="home-page">
    <section className="hero"><div className="wrap hero-grid">
      <MotionReveal mode="enter" className="hero-copy"><span className="eyebrow">{brandTagline}</span><h1>Make your next financial decision <em>with clarity.</em></h1><p className="hero-lede">Thoughtful conversations across protection, planning and financial services, so your next step can feel clearer.</p><div className="hero-actions"><Button component={LinkBehavior} href="/contact" variant="contained" color="secondary" endIcon={<MaterialIcon name="arrowNext"/>}>Talk with Dhruv Finserve</Button><Button component={LinkBehavior} href="/services" variant="outlined" color="inherit" endIcon={<MaterialIcon name="open"/>}>Explore services</Button></div><div className="hero-assurance"><MaterialIcon name="verified" fontSize="small"/>Clear information. Personal attention. No pressure.</div></MotionReveal>
      <MotionReveal mode="enter" delay={0.12} className="hero-art" ariaLabel="Clarity begins with a conversation"><div className="art-orbit"/><div className="art-card"><div className="art-card-top"><span>A more considered approach</span><span className="art-card-mark"><MaterialIcon name="explore"/></span></div><div className="art-line"/><Typography component="h2" variant="h4">Clarity begins with a conversation.</Typography><Typography component="p" variant="body1">Make room for the questions that matter before deciding what comes next.</Typography><div className="art-line"/><div className="art-card-bottom"><span>YOUR NEXT CHAPTER</span><span className="art-dots"><i/><i/><i/></span></div></div></MotionReveal>
    </div></section>
    <section className="value-strip"><div className="wrap value-grid"><div className="value-item"><MaterialIcon name="check" fontSize="small"/>Customer-first conversations</div><div className="value-item"><MaterialIcon name="check" fontSize="small"/>Clear explanations</div><div className="value-item"><MaterialIcon name="check" fontSize="small"/>Support at your pace</div></div></section>
    <section className="home-services section"><div className="wrap"><div className="section-head"><div><span className="eyebrow">How we can help</span><Typography component="h2" variant="h2">Services for the choices life brings.</Typography></div><Button component={LinkBehavior} href="/services" variant="outlined" color="primary" endIcon={<MaterialIcon name="arrowNext"/>}>View all services</Button></div><div className="services-grid">{services.map((service, index) => <MotionReveal key={service.slug} delay={index * 0.045}><Card className="service-material-card" variant="outlined"><CardActionArea component={LinkBehavior} href={`/services/${service.slug}`} className="service-card"><CardContent className="service-card-content"><span className="service-icon"><ServiceIcon slug={service.slug}/></span><Typography component="h3" variant="h6">{service.title}</Typography><Typography component="p" variant="body2">{service.short}</Typography><span className="card-link">Explore service <MaterialIcon name="open" fontSize="small"/></span></CardContent></CardActionArea></Card></MotionReveal>)}</div></div></section>
    <section className="approach-section section"><div className="wrap approach-grid"><MotionReveal><div className="approach-copy"><span className="eyebrow">A relationship built on clarity</span><Typography component="h2" variant="h2">Financial decisions deserve a human conversation.</Typography><p>Dhruv Finserve is built around a simple belief: people make more confident decisions when information is clear and the conversation starts with what matters to them.</p><Button className="approach-cta" component={LinkBehavior} href="/about" variant="contained" color="primary" endIcon={<MaterialIcon name="arrowNext"/>}>Get to know us</Button></div></MotionReveal><div className="principles-grid">{principles.map(({ icon, title, copy }, index) => <MotionReveal key={title} delay={index * 0.055}><Card variant="outlined" className="principle-card"><CardContent><MaterialIcon name={icon} aria-hidden={true}/><Typography component="h3" variant="subtitle1">{title}</Typography><Typography component="p" variant="body2">{copy}</Typography></CardContent></Card></MotionReveal>)}</div></div></section>
    <section className="contact-band section"><div className="wrap contact-band-grid"><MotionReveal><div><span className="eyebrow">Let us begin</span><Typography component="h2" variant="h2">A good first step is a conversation.</Typography><p className="muted contact-copy">Tell us what you would like to discuss. We will respond using your preferred contact method.</p><p className="muted contact-privacy-note">Please do not include identity numbers, bank details, passwords, or sensitive financial documents.</p></div></MotionReveal><MotionReveal delay={0.08}><div className="contact-form-card"><EnquiryForm/></div></MotionReveal></div></section>
  </main><WhatsAppButton/></>;
}

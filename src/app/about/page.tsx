import type { Metadata } from "next";
import { MaterialIcon } from "@/components/material-icon";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import LinkBehavior from "@/components/link-behavior";
import { MotionReveal } from "@/components/motion-reveal";

export const metadata: Metadata = { title: "About", description: "Learn about Dhruv Finserve's customer-first approach to financial services." };

const values = [
  { icon: "handshake", title: "Personal attention", copy: "Every conversation starts with the individual priorities and questions that matter to you." },
  { icon: "visibility", title: "Clarity and transparency", copy: "We aim to explain key terms, considerations, and limitations in plain language." },
  { icon: "explore", title: "A thoughtful process", copy: "We believe people should have the information and space to understand their choices." },
 ] as const;
export default function About() {
  return <main>
    <section className="page-hero"><div className="wrap"><span className="eyebrow">About Dhruv Finserve</span><h1>A little more clarity can make a meaningful difference.</h1><p>Dhruv Finserve is an Indian financial-services business focused on making important conversations easier to navigate.</p></div></section>
    <section className="section"><div className="wrap content-reading"><p className="about-intro">Our approach begins with listening, explaining clearly, and giving people room to make informed decisions.</p><div className="about-values">{values.map(({ icon, title, copy }, index) => <MotionReveal key={title} delay={index * 0.06}><article className="about-value"><MaterialIcon name={icon} aria-hidden={true}/><Typography component="h2" variant="h6">{title}</Typography><Typography component="p" variant="body2">{copy}</Typography></article></MotionReveal>)}</div><section className="professional-background"><span className="eyebrow">Professional background</span><p>The business owner has more than 20 years of experience in the insurance industry.</p><p className="mfd-disclosure"><strong>AMFI-registered Mutual Fund Distributor</strong><br/>Amitkumar Rameshchandra Shah | ARN 373456</p></section><Button component={LinkBehavior} href="/contact" variant="contained" color="primary" endIcon={<MaterialIcon name="arrowNext"/>}>Start a conversation</Button></div></section>
  </main>;
}

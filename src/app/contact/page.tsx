import type { Metadata } from "next";
import { MaterialIcon } from "@/components/material-icon";
import Typography from "@mui/material/Typography";
import { EnquiryForm } from "@/components/enquiry-form";
import { config } from "@/lib/config";
import { WhatsAppButton } from "@/components/site-shell";
import { MotionReveal } from "@/components/motion-reveal";

export const metadata: Metadata = { title: "Contact", description: "Contact Dhruv Finserve or send an enquiry." };

export default function Contact() {
  return <main>
    <section className="section"><div className="wrap contact-layout"><MotionReveal><div className="contact-info-card"><div className="contact-info-card-top"><span>Contact information</span><span className="contact-info-mark"><MaterialIcon name="forum"/></span></div><div className="contact-info-card-rule"/><Typography component="h1" variant="h1" className="contact-heading">Let&apos;s talk about what&apos;s on your mind.</Typography><Typography component="p" variant="body1" className="contact-intro">Send us a note and we&apos;ll respond using the contact method you prefer.</Typography><div className="contact-details">
      {config.businessPhone && <p className="contact-detail"><MaterialIcon name="phone" fontSize="small"/><a href={`tel:${config.businessPhone}`}>{config.businessPhone}</a></p>}
      {config.businessEmail && <p className="contact-detail"><MaterialIcon name="email" fontSize="small"/><a href={`mailto:${config.businessEmail}`}>{config.businessEmail}</a></p>}
      {config.location && <p className="contact-detail"><MaterialIcon name="location" fontSize="small"/>{config.location}</p>}
      {config.hours && <p className="contact-detail"><MaterialIcon name="schedule" fontSize="small"/>{config.hours}</p>}
      {!config.businessPhone && !config.businessEmail && <p className="contact-details-empty">Business contact details will be published after configuration.</p>}
    </div><div className="contact-info-card-rule contact-info-card-footer-rule"/><div className="contact-info-card-footer"><span>PERSONAL ATTENTION, AT YOUR PACE</span><span aria-hidden="true">•••</span></div></div></MotionReveal><MotionReveal delay={0.08}><div className="contact-form-card"><EnquiryForm/></div></MotionReveal></div></section><WhatsAppButton/>
  </main>;
}

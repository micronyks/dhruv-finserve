import Link from "next/link";
import Button from "@mui/material/Button";
import { config } from "@/lib/config";
import { Logo } from "@/components/brand-logo";
import { MaterialIcon } from "@/components/material-icon";
import { brandTagline } from "@/lib/brand";

export { Logo } from "@/components/brand-logo";

export function SiteFooter() {
  return <footer className="site-footer"><div className="wrap">
    <div className="footer-inner">
    <div className="footer-contact-band">
      <div className="footer-contact-heading"><span>GET IN TOUCH</span><strong>We’re here for your questions.</strong></div>
      {config.businessPhone && <a className="footer-contact-link" href={`tel:${config.businessPhone}`}><span className="footer-contact-icon"><MaterialIcon name="phone"/></span><span><small>Call us</small><strong>{config.businessPhone}</strong></span></a>}
      {config.businessEmail && <a className="footer-contact-link" href={`mailto:${config.businessEmail}`}><span className="footer-contact-icon"><MaterialIcon name="email"/></span><span><small>Email us</small><strong>{config.businessEmail}</strong></span></a>}
      {!config.businessPhone && !config.businessEmail && <small className="footer-contact-placeholder">Business contact details will appear here after configuration.</small>}
    </div>
    <div className="footer-grid">
      <div className="footer-brand-column">
        <Logo/>
        <p className="footer-intro">Helping you make more informed financial decisions, with clarity and a personal approach.</p>
        <p className="footer-tagline">{brandTagline}</p>
      </div>
      <div><b>Explore</b><div className="footer-links"><Link href="/services">Our services</Link><Link href="/about">About Dhruv Finserve</Link><Link href="/contact">Contact</Link><Link href="/admin/dashboard">Admin portal</Link></div></div>
      <div><b>Information</b><div className="footer-links"><Link href="/privacy">Privacy policy</Link><Link href="/terms">Terms</Link><Link href="/disclaimer">Disclaimer</Link></div></div>
    </div>
    <div className="footer-bottom"><p className="footer-disclaimer">General information only. This website does not provide personalized investment advice. Service availability and regulated activities are subject to applicable registrations and authorization. Legal pages are draft templates requiring review.</p><p className="footer-copyright">Copyright 2026 Dhruv Finserve</p></div>
    </div>
  </div></footer>;
}

export function WhatsAppButton(){if(!config.whatsapp)return null;const href=`https://wa.me/${config.whatsapp}?text=${encodeURIComponent("Hello Dhruv Finserve, I would like to make an enquiry.")}`;return <Button aria-label="Chat with Dhruv Finserve on WhatsApp" href={href} target="_blank" rel="noreferrer" variant="contained" color="primary" startIcon={<MaterialIcon name="forum"/>} endIcon={<MaterialIcon name="open"/>} className="whatsapp-fab">WhatsApp us</Button>}



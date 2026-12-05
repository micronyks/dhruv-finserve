import type { Metadata } from "next";
import { Legal } from "@/components/legal";

export const metadata: Metadata = { title: "Privacy Policy" };
export default function Privacy() {
  return <Legal title="Privacy Policy" label="Draft template | requires legal review">
    <p>This draft describes the intended handling of enquiries submitted through this website. Replace it with a policy reviewed for the business&apos;s actual practices and applicable Indian privacy requirements before launch.</p>
    <h2>Information collected</h2><p>The enquiry form collects name, mobile number, email address, service interest, preferred contact method, message, consent, and submission metadata so the business can respond and manage enquiries.</p>
    <h2>Use and sharing</h2><p>Information is intended to be used to respond to an enquiry and administer the relationship. Do not submit Aadhaar, PAN, bank details, passwords, account credentials, or sensitive financial documents. Configure retention, hosting, access, and any processor disclosures before production.</p>
    <h2>Your choices</h2><p>Provide a verified business contact address here for privacy requests. This template is not legal advice.</p>
  </Legal>;
}
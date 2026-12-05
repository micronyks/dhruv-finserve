import type { Metadata } from "next";
import { Legal } from "@/components/legal";

export const metadata: Metadata = { title: "Terms and Conditions" };
export default function Terms() {
  return <Legal title="Terms and Conditions" label="Draft template | requires legal review">
    <p>This website provides general information about Dhruv Finserve and a way to submit enquiries. These draft terms require review and must be adapted to actual business operations.</p>
    <h2>General information</h2><p>Website content is for general informational purposes. It is not an offer, personalized financial advice, or a guarantee of eligibility, availability, returns, or outcomes.</p>
    <h2>Third-party services</h2><p>Links to third-party services are provided for convenience. Their terms and privacy practices apply.</p>
    <h2>Updates</h2><p>Business identity, address for notices, applicable laws, effective date, and dispute terms must be verified and added before publication. This template is not legal advice.</p>
  </Legal>;
}
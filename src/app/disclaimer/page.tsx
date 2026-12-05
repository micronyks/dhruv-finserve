import type { Metadata } from "next";
import { Legal } from "@/components/legal";

export const metadata: Metadata = { title: "Disclaimer" };
export default function Disclaimer() {
  return <Legal title="Disclaimer" label="Draft template | requires legal review">
    <p>Information on this website is general and educational. It does not account for an individual&apos;s objectives, financial situation, needs, or risk tolerance and should not be treated as personalized investment, insurance, tax, or legal advice.</p>
    <p>Financial products involve terms, costs, risks, exclusions, and possible loss. Review official product documents and consult appropriately authorized professionals before acting.</p>
    <p>Mutual fund distribution is provided by Amitkumar Rameshchandra Shah, AMFI-registered Mutual Fund Distributor (ARN 373456). This does not represent SEBI Investment Adviser or Portfolio Management Services registration. Other regulated activities are offered only where appropriately authorized.</p>
    <p>This is a draft template requiring review for actual services and applicable regulations; it is not legal advice.</p>
  </Legal>;
}

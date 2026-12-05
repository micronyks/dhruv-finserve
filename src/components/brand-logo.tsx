import Image from "next/image";
import Link from "next/link";

export function Logo() {
  return <Link href="/" className="brand" aria-label="Dhruv Finserve home">
    <span className="brand-mark-window" aria-hidden="true">
      <Image src="/brand/forest-green-finance-monogram-final.png" alt="" width={1536} height={1024} priority/>
    </span>
    <span className="brand-copy"><strong className="brand-name">DHRUV</strong><small className="brand-sub">FINSERVE</small></span>
  </Link>;
}

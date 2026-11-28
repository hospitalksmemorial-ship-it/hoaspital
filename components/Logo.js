import Link from "next/link";
import { Activity } from "lucide-react";

export default function Logo({ light = false }) {
  return (
    <Link className={`brand ${light ? "brand-light" : ""}`} href="/" aria-label="K.S. Memorial Hospital home">
      <span className="brand-mark"><Activity size={27} strokeWidth={2.4} /></span>
      <span className="brand-copy">
        <strong>K.S. Memorial</strong>
        <small>Hospital &amp; Rehab Science</small>
      </span>
    </Link>
  );
}

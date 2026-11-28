import Link from "next/link";
import { ReactNode } from "react";

export function ArrowLink({ href, children, light = false }: { href: string; children: ReactNode; light?: boolean }) {
  return <Link className={`arrow-link ${light ? "arrow-link-light" : ""}`} href={href}>{children}<span>↗</span></Link>;
}

export function SectionHeading({ eyebrow, title, text, align = "left" }: { eyebrow: string; title: string; text?: string; align?: "left" | "center" }) {
  return <div className={`section-heading ${align === "center" ? "heading-center" : ""}`}><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{text && <p>{text}</p>}</div>;
}

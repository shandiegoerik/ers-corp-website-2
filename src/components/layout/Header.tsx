"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { createWhatsAppUrl, defaultWhatsAppMessage } from "@/lib/whatsapp";

const links = [
  ["Model", "/model"],
  ["Promo", "/promo"],
  ["Teknologi", "/teknologi-subaru"],
  ["Artikel", "/artikel"],
  ["Tentang Mas Erik", "/tentang"],
];

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  if (pathname?.startsWith("/admin")) {
    return null;
  }

  return (
    <header className="site-header">
      <div className="announcement">Butuh info harga atau promo terbaru? <span>Konsultasi langsung dengan Mas Erik.</span></div>
      <div className="container nav-wrap">
        <Link className="brand" href="/" onClick={() => setOpen(false)}>
          <span className="brand-mark">S</span>
          <span><strong>INFO SUBARU</strong><small>JAKARTA</small></span>
        </Link>
        <button className="menu-toggle" aria-label="Buka menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          <span /><span /><span />
        </button>
        <nav className={`main-nav ${open ? "is-open" : ""}`} aria-label="Navigasi utama">
          {links.map(([label, href]) => <Link key={href} href={href} onClick={() => setOpen(false)}>{label}</Link>)}
          <Link className="nav-contact" href="/kontak" onClick={() => setOpen(false)}>Kontak</Link>
          <a className="button button-small button-red" href={createWhatsAppUrl(defaultWhatsAppMessage)} target="_blank" rel="noreferrer" onClick={() => setOpen(false)}><span className="wa-icon">◔</span> Chat WhatsApp</a>
        </nav>
      </div>
    </header>
  );
}

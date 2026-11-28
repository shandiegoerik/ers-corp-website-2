"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/data/site";
import { createWhatsAppUrl, defaultWhatsAppMessage } from "@/lib/whatsapp";

export function Footer() {
  const pathname = usePathname();

  if (pathname?.startsWith("/admin")) {
    return null;
  }

  return <>
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-intro">
          <Link className="brand brand-light" href="/"><span className="brand-mark">S</span><span><strong>INFO SUBARU</strong><small>JAKARTA</small></span></Link>
          <p>Kenali Subaru lebih dekat, konsultasikan kebutuhan Anda bersama Mas Erik di Jakarta.</p>
          <a className="footer-wa" href={createWhatsAppUrl(defaultWhatsAppMessage)} target="_blank" rel="noreferrer"><span>↗</span> Konsultasi via WhatsApp</a>
        </div>
        <div><h4>Jelajahi</h4><Link href="/model">Semua Model</Link><Link href="/promo">Promo</Link><Link href="/teknologi-subaru">Teknologi Subaru</Link><Link href="/artikel">Artikel</Link></div>
        <div><h4>Bantuan</h4><Link href="/test-drive">Booking Test Drive</Link><Link href="/tentang">Tentang Mas Erik</Link><Link href="/kontak">Kontak & Lokasi</Link><Link href="/kebijakan-privasi">Kebijakan Privasi</Link></div>
        <div className="footer-contact"><h4>Temui Kami</h4><strong>{site.dealer}</strong><p>{site.address}</p><a href={`tel:+${site.whatsapp}`}>{site.displayPhone}</a></div>
      </div>
      <div className="container footer-bottom"><span>© {new Date().getFullYear()} {site.name}</span><span>Website informasi & promosi personal</span></div>
    </footer>
    <a className="mobile-wa" href={createWhatsAppUrl(defaultWhatsAppMessage)} target="_blank" rel="noreferrer"><span className="wa-bubble">◔</span> Konsultasi via WhatsApp <span>↗</span></a>
  </>;
}

import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import { EventPopup } from "@/components/layout/EventPopup";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dealer Subaru Jakarta — Harga, Promo & Test Drive | Erik",
  description: "Harga Subaru Jakarta terbaru, promo, simulasi kredit, dan booking test drive di Plaza Subaru Kebon Jeruk bersama Erik, Subaru Consultant. Forester, Crosstrek, Outback, WRX, dan BRZ.",
  metadataBase: new URL("https://ers-corp.my.id/subaru"),
  openGraph: { title: "Dealer Subaru Jakarta — Harga, Promo & Test Drive | Erik", description: "Harga Subaru Jakarta terbaru dan test drive di Plaza Subaru Kebon Jeruk bersama Erik.", type: "website", url: "https://ers-corp.my.id/subaru", images: ["https://inging.s3-ap-southeast-1.amazonaws.com/website/vehicles/img_1_the_all-new_forester.png"] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "AutoDealer", name: "Erik — Subaru Consultant Plaza Subaru Kebon Jeruk", url: "https://ers-corp.my.id/subaru", telephone: "+62-895-4201-10010", address: { "@type": "PostalAddress", streetAddress: "Jl. Panjang No.26, Kedoya Utara, Kec. Kb. Jeruk", addressLocality: "Jakarta Barat", addressRegion: "DKI Jakarta", postalCode: "11520", addressCountry: "ID" }, areaServed: "Jabodetabek" }) }} />
        <Header />
        {children}
        <Footer />
        <WhatsAppFloat />
        <EventPopup />
      </body>
    </html>
  );
}

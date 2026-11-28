import fs from "fs";
import path from "path";

const CONTENT_FILE = path.join(process.cwd(), "src", "data", "site-content.json");

export type SiteData = {
  adminPin: string;
  site: {
    name: string;
    salesName: string;
    whatsapp: string;
    displayPhone: string;
    dealer: string;
    address: string;
    mapsUrl: string;
  };
  slides: {
    eyebrow: string;
    title: string;
    description: string;
    image: string;
    primaryCtaText: string;
    primaryCtaHref: string;
    isExternal?: boolean;
    secondaryCtaText: string;
    secondaryCtaHref: string;
    note?: string;
  }[];
  articles: {
    category: string;
    tag?: string;
    date: string;
    title: string;
    text: string;
    image: string;
    href?: string;
  }[];
  popup: {
    enabled: boolean;
    image: string;
    title: string;
    text: string;
    ctaText: string;
    ctaHref: string;
  };
};

export function getContent(): SiteData {
  try {
    if (fs.existsSync(CONTENT_FILE)) {
      const data = fs.readFileSync(CONTENT_FILE, "utf-8");
      const parsed = JSON.parse(data);
      if (!parsed.popup) {
        parsed.popup = {
          enabled: true,
          image: "https://inging.s3-ap-southeast-1.amazonaws.com/website/vehicles/img_1_wrx.png",
          title: "Selamat datang di Info Subaru Jakarta",
          text: "Tanya harga, promo, dan jadwal test drive langsung ke Mas Erik di Plaza Subaru Kebon Jeruk.",
          ctaText: "Chat WhatsApp",
          ctaHref: "https://wa.me/62895420110010?text=Halo%20Mas%20Erik%2C%20saya%20ingin%20info%20Subaru.",
        };
      }
      return parsed;
    }
  } catch (err) {
    console.error("Error reading site-content.json:", err);
  }

  // Fallback defaults if file missing
  return {
    adminPin: "123456",
    site: {
      name: "Info Subaru Jakarta",
      salesName: "Mas Erik Subaru Jakarta",
      whatsapp: "62895420110010",
      displayPhone: "0895 4201 10010",
      dealer: "Plaza Subaru Kebon Jeruk",
      address: "Jl. Panjang No.26, Kedoya Utara, Kec. Kb. Jeruk, Kota Jakarta Barat, DKI Jakarta 11520",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Plaza%20Subaru%20Kebon%20Jeruk%20Jakarta",
    },
    slides: [],
    articles: [],
    popup: {
      enabled: true,
      image: "https://inging.s3-ap-southeast-1.amazonaws.com/website/vehicles/img_1_wrx.png",
      title: "Selamat datang di Info Subaru Jakarta",
      text: "Tanya harga, promo, dan jadwal test drive langsung ke Mas Erik di Plaza Subaru Kebon Jeruk.",
      ctaText: "Chat WhatsApp",
      ctaHref: "https://wa.me/62895420110010?text=Halo%20Mas%20Erik%2C%20saya%20ingin%20info%20Subaru.",
    },
  };
}

export function saveContent(content: Partial<SiteData>): SiteData {
  const current = getContent();
  const updated: SiteData = {
    ...current,
    ...content,
    site: { ...current.site, ...(content.site || {}) },
    slides: content.slides || current.slides,
    articles: content.articles || current.articles,
    popup: { ...(current.popup || {}), ...(content.popup || {}) } as SiteData["popup"],
  };

  try {
    fs.writeFileSync(CONTENT_FILE, JSON.stringify(updated, null, 2), "utf-8");
  } catch (err) {
    console.error("Error saving site-content.json:", err);
    throw err;
  }

  return updated;
}

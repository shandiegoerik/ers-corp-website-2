import { site } from "@/data/site";

export function createWhatsAppUrl(message: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const defaultWhatsAppMessage =
  "Halo Mas Erik, saya mengunjungi website Info Subaru Jakarta. Saya ingin mendapatkan informasi mengenai mobil Subaru. Boleh dibantu?";

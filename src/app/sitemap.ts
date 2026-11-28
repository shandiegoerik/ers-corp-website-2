import { MetadataRoute } from "next";
import { models } from "@/data/site";
export default function sitemap(): MetadataRoute.Sitemap { const base = "https://ers-corp.my.id/subaru"; const paths = ["", "/model", "/promo", "/teknologi-subaru", "/test-drive", "/tentang", "/kontak", "/artikel", "/kebijakan-privasi"]; return [...paths.map(path => ({ url: `${base}${path}`, lastModified: new Date() })), ...models.map(model => ({ url: `${base}/model/${model.slug}`, lastModified: new Date() }))]; }

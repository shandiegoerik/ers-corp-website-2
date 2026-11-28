import { MetadataRoute } from "next";
export default function robots(): MetadataRoute.Robots { return { rules: { userAgent: "*", allow: "/", disallow: "/subaru/admin/" }, sitemap: "https://ers-corp.my.id/subaru/sitemap.xml" }; }

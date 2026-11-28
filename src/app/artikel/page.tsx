import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { SectionHeading } from "@/components/ui/Button";
import { getContent } from "@/lib/contentStore";

export const dynamic = "force-dynamic";

export const metadata = { title: "Artikel Subaru | Info Subaru Jakarta", description: "Artikel dan panduan seputar Subaru, teknologi, model, dan proses pembelian." };

export default function ArticlesPage() {
  const content = getContent();
  const articles = content.articles;

  return <main><section className="page-hero"><div className="container"><Breadcrumb current="Artikel" /><span className="eyebrow">JOURNAL</span><h1>Cerita, insight, dan<br /><em>cara memahami Subaru.</em></h1><p>Konten edukasi untuk membantu Anda membuat keputusan dengan lebih percaya diri.</p></div></section><section className="section articles-section"><div className="container"><SectionHeading eyebrow="PILIHAN EDITOR" title="Baca sebelum Anda memilih." text="Artikel dan informasi terbaru seputar Subaru di Jakarta, dikelola langsung oleh Mas Erik." /><div className="article-grid">{articles.map((article, i) => <article className={`article-card ${i === 0 ? "article-card-featured" : ""}`} key={article.title}><div><img src={article.image} alt={`Artikel Subaru ${article.category}`} /><span className="article-category">{article.category}</span></div><div className="article-body"><small>{article.date || "06 NOV 2026"}</small><h2>{article.title}</h2><p>{article.text}</p><span className="text-link">Baca artikel <span>→</span></span></div></article>)}</div></div></section><section className="simple-cta"><div className="container"><span className="eyebrow">TOPIK YANG ANDA CARI</span><h2>Punya pertanyaan yang belum terjawab?</h2><a className="button button-red" href="https://wa.me/62895420110010?text=Halo%20Mas%20Erik%2C%20saya%20punya%20pertanyaan%20tentang%20Subaru." target="_blank" rel="noreferrer">Tanya Mas Erik <span>↗</span></a></div></section></main>;
}

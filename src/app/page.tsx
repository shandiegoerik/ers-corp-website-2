import Link from "next/link";
import { models, technology, faqs } from "@/data/site";
import { getContent } from "@/lib/contentStore";
import { createWhatsAppUrl, defaultWhatsAppMessage } from "@/lib/whatsapp";
import { ModelCard } from "@/components/models/ModelCard";
import { ArrowLink, SectionHeading } from "@/components/ui/Button";
import { HeroCarousel } from "@/components/home/HeroCarousel";

export const dynamic = "force-dynamic";

export default function Home() {
  const content = getContent();
  const site = content.site;
  const slides = content.slides;
  const articles = content.articles;

  return <main>
    <HeroCarousel slides={slides} />

    <section className="service-strip"><div className="container service-grid"><div className="service-intro"><span className="eyebrow">LAYANAN PERSONAL</span><h2>Lebih dari sekadar mencari mobil.</h2></div><div className="service-item"><span className="service-number">01</span><div><strong>Konsultasi</strong><p>Temukan model sesuai kebutuhan Anda.</p></div></div><div className="service-item"><span className="service-number">02</span><div><strong>Pilihan Pembelian</strong><p>Informasi cash, kredit, dan trade-in.</p></div></div><div className="service-item"><span className="service-number">03</span><div><strong>Test Drive</strong><p>Rasakan pengalaman berkendara Subaru.</p></div></div></div></section>

    <section className="section models-section"><div className="container"><div className="section-top"><SectionHeading eyebrow="PILIHAN UNTUK ANDA" title="Kenali lini Subaru." text="Setiap model memiliki karakter yang berbeda. Temukan yang paling sesuai dengan gaya hidup dan perjalanan Anda." /><ArrowLink href="/model">Lihat semua model</ArrowLink></div><div className="model-grid">{models.map(model => <ModelCard key={model.slug} model={model} />)}</div></div></section>

    <section className="section articles-section" style={{ background: "var(--soft)", borderTop: "1px solid var(--line)" }}>
      <div className="container">
        <div className="section-top">
          <SectionHeading
            eyebrow="INFO, FLYER &amp; EVENT"
            title="Update &amp; Brosur Terbaru."
            text="Informasi promo event gathering dealer, brosur dan skema pembiayaan resmi, serta wawasan seputar dunia Subaru."
          />
          <ArrowLink href="/artikel">Lihat semua info &amp; flyer</ArrowLink>
        </div>
        <div className="article-grid">
          {articles.map((article, i) => (
            <article className={`article-card ${i === 0 ? "article-card-featured" : ""}`} key={article.title}>
              <div>
                <img src={article.image} alt={article.title} />
                <span className="article-category">{article.category}</span>
              </div>
              <div className="article-body">
                <small>{article.date}</small>
                <h2>{article.title}</h2>
                <p>{article.text}</p>
                <Link href={article.href || "/artikel"} className="text-link">
                  Lihat selengkapnya <span>→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>

    <section className="dark-section why-section"><div className="container why-grid"><div className="why-copy"><span className="eyebrow eyebrow-light">THE SUBARU WAY</span><h2>Dibuat dengan tujuan. Dijalani dengan percaya diri.</h2><p>Subaru hadir dengan pendekatan engineering yang khas, untuk membantu Anda menikmati perjalanan dengan rasa aman dan karakter yang berbeda.</p><ArrowLink href="/teknologi-subaru" light>Kenali teknologi Subaru</ArrowLink></div><div className="tech-list">{technology.map((item, index) => <div className="tech-row" key={item.title}><span>{item.number}</span><div><h3>{item.title}</h3><p>{item.text}</p></div><span className="tech-plus">↗</span></div>)}</div></div></section>

    <section className="section promo-section"><div className="container promo-grid"><div className="promo-visual"><img src="https://inging.s3-ap-southeast-1.amazonaws.com/website/vehicles/img_1_wrx.png" alt="Subaru WRX resmi Subaru Indonesia" /><div className="promo-stamp"><span>ASK</span><strong>Mas Erik</strong><small>for details</small></div></div><div className="promo-copy"><span className="eyebrow">PROGRAM TERKINI</span><h2>Informasi yang Anda butuhkan, tanpa janji yang berlebihan.</h2><p>Harga dan promo dapat berubah. Dapatkan informasi terbaru yang sesuai dengan model dan kebutuhan Anda melalui konsultasi langsung.</p><div className="promo-line"><span>01</span><strong>Harga &amp; promo terbaru</strong><small>Perlu dikonfirmasi berdasarkan program yang sedang berlaku.</small></div><a className="button button-dark" href={createWhatsAppUrl("Halo Mas Erik, saya ingin mengetahui harga dan promo Subaru yang sedang berlaku.")} target="_blank" rel="noreferrer">Tanyakan promo hari ini <span>↗</span></a></div></div></section>

    <section className="profile-section"><div className="container profile-grid"><div className="profile-image"><img src="/subaru/images/erik.jpg" alt="Erik, Subaru Consultant Plaza Subaru Kebon Jeruk" /><span className="profile-label">YOUR SUBARU<br /><b>CONTACT</b></span></div><div className="profile-copy"><span className="eyebrow">KENALAN DENGAN SALES ANDA</span><h2>Mas Erik Subaru Jakarta.</h2><p className="profile-lead">“Saya percaya memilih mobil yang tepat dimulai dari percakapan yang jujur dan informatif.”</p><p>Saya siap membantu Anda memahami perbedaan setiap model, menjawab pertanyaan tentang proses pembelian, dan mengatur test drive sesuai ketersediaan di Plaza Subaru Kebon Jeruk.</p><ArrowLink href="/tentang">Kenali Mas Erik lebih dekat</ArrowLink></div></div></section>

    <section className="process-section"><div className="container"><SectionHeading eyebrow="MULAI DARI SINI" title="Perjalanan menuju Subaru Anda." align="center" /><div className="process-grid"><div><span>01</span><h3>Pilih model</h3><p>Kenali pilihan Subaru dan temukan karakter yang cocok.</p></div><div><span>02</span><h3>Konsultasikan</h3><p>Ceritakan kebutuhan Anda, kami bantu jelaskan opsinya.</p></div><div><span>03</span><h3>Atur test drive</h3><p>Rasakan langsung dan diskusikan langkah berikutnya.</p></div></div></div></section>

    <section className="location-section"><div className="container location-grid"><div className="location-copy"><span className="eyebrow eyebrow-light">KUNJUNGI KAMI</span><h2>Temui Subaru Anda di Jakarta Barat.</h2><p>Plaza Subaru Kebon Jeruk siap menjadi tempat Anda mengenal Subaru lebih dekat.</p><div className="address"><strong>{site.dealer}</strong><span>{site.address}</span></div><a className="button button-outline" href={site.mapsUrl} target="_blank" rel="noreferrer">Buka Google Maps <span>↗</span></a></div><div className="map-placeholder"><div className="map-grid-lines" /><span className="map-pin">+</span><div className="map-label"><small>PLAZA SUBARU</small><strong>KEBON JERUK</strong></div></div></div></section>

    <section className="section faq-section"><div className="container faq-grid"><div><span className="eyebrow">PERTANYAAN UMUM</span><h2>Masih ingin tahu lebih banyak?</h2><p>Belum menemukan jawaban yang Anda cari? <a href={createWhatsAppUrl(defaultWhatsAppMessage)} target="_blank" rel="noreferrer">Tanyakan langsung kepada Mas Erik.</a></p></div><div className="faq-list">{faqs.map((faq, i) => <details key={faq.q} open={i === 0}><summary>{faq.q}<span>+</span></summary><p>{faq.a}</p></details>)}</div></div></section>

    <section className="final-cta"><div className="container final-cta-inner"><span className="eyebrow eyebrow-light">YOUR NEXT JOURNEY</span><h2>Sudah siap mengenal Subaru lebih dekat?</h2><a className="button button-red" href={createWhatsAppUrl(defaultWhatsAppMessage)} target="_blank" rel="noreferrer">Mulai percakapan <span>↗</span></a></div></section>
  </main>;
}

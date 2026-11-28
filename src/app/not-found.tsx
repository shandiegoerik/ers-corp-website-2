import Link from "next/link";

export default function NotFound() { return <main className="not-found"><span className="eyebrow">404 / PAGE NOT FOUND</span><h1>Halaman ini<br /><em>belum ditemukan.</em></h1><p>Mungkin alamatnya berubah. Mari kembali ke halaman utama.</p><Link className="button button-red" href="/">Kembali ke Home <span>↗</span></Link></main>; }

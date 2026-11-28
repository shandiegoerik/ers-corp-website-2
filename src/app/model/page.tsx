import { models } from "@/data/site";
import { ModelCard } from "@/components/models/ModelCard";
import { SectionHeading } from "@/components/ui/Button";
import { Breadcrumb } from "@/components/layout/Breadcrumb";

export const metadata = { title: "Model Subaru | Info Subaru Jakarta", description: "Kenali pilihan model Subaru untuk kebutuhan harian, keluarga, petualangan, dan pengalaman berkendara." };

export default function ModelsPage() {
  return <main><section className="page-hero"><div className="container"><Breadcrumb current="Model Subaru" /><span className="eyebrow">MODEL SUBARU</span><h1>Temukan model yang<br /><em>berbicara untuk Anda.</em></h1><p>Enam karakter berbeda. Satu pengalaman Subaru yang khas. Jelajahi pilihannya dan konsultasikan kebutuhan Anda.</p></div></section><section className="section"><div className="container"><div className="catalog-filter"><span>Menampilkan semua model</span><div><button className="filter-active">Semua</button><button>SUV</button><button>Sports Car</button><button>Wagon</button></div></div><div className="model-grid model-grid-large">{models.map(model => <ModelCard key={model.slug} model={model} />)}</div></div></section><section className="simple-cta"><div className="container"><span className="eyebrow">BUTUH REKOMENDASI?</span><h2>Biarkan percakapan membantu Anda memilih.</h2><a className="button button-red" href="https://wa.me/62895420110010?text=Halo%20Mas%20Erik%2C%20saya%20butuh%20bantuan%20memilih%20model%20Subaru." target="_blank" rel="noreferrer">Bantu saya memilih <span>↗</span></a></div></section></main>;
}

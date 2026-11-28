import Link from "next/link";
import { Model } from "@/data/site";

export function ModelCard({ model, featured = false }: { model: Model; featured?: boolean }) {
  return <article className={`model-card ${featured ? "model-card-featured" : ""}`}>
    <div className="model-image-wrap"><img src={model.image} alt={`Subaru ${model.name} resmi Subaru Indonesia`} /><span className="card-category">{model.category}</span><span className="image-arrow">↗</span></div>
    <div className="model-card-body"><span className="model-eyebrow">{model.eyebrow}</span><h3>Subaru {model.name}</h3><p>{model.tagline}</p><div className="model-price"><span>Harga mulai</span><strong>{model.price}</strong></div><Link href={`/model/${model.slug}`} className="text-link">Lihat detail <span>→</span></Link></div>
  </article>;
}

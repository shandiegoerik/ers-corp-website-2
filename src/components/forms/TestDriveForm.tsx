"use client";

import { FormEvent, useState } from "react";
import { createWhatsAppUrl } from "@/lib/whatsapp";
import { models } from "@/data/site";

export function TestDriveForm() {
  const [error, setError] = useState("");
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") || "").trim();
    const phone = String(form.get("phone") || "").trim();
    const model = String(form.get("model") || "");
    if (!name || !phone || !model) { setError("Mohon lengkapi nama, nomor WhatsApp, dan model yang diminati."); return; }
    setError("");
    const message = `Halo Mas Erik, saya ingin mengajukan test drive Subaru.\n\nNama: ${name}\nNomor WhatsApp: ${phone}\nModel diminati: ${model}\nArea domisili: ${String(form.get("area") || "-")}\nTanggal yang diinginkan: ${String(form.get("date") || "-")}\nCatatan: ${String(form.get("notes") || "-")}\n\nMohon dibantu untuk ketersediaan jadwalnya.`;
    window.open(createWhatsAppUrl(message), "_blank", "noopener,noreferrer");
  }
  return <form className="lead-form" onSubmit={submit}>
    <div className="form-row"><label>Nama lengkap <input name="name" placeholder="Masukkan nama Anda" /></label><label>Nomor WhatsApp <input name="phone" type="tel" placeholder="08xxxxxxxxxx" /></label></div>
    <div className="form-row"><label>Model yang diminati <select name="model" defaultValue=""><option value="" disabled>Pilih model</option>{models.map(model => <option key={model.slug}>{model.name}</option>)}</select></label><label>Area domisili <input name="area" placeholder="Contoh: Jakarta Selatan" /></label></div>
    <div className="form-row"><label>Tanggal yang diinginkan <input name="date" type="date" /></label><label>Catatan tambahan <input name="notes" placeholder="Kebutuhan atau pertanyaan Anda" /></label></div>
    <label className="consent"><input type="checkbox" required /> <span>Saya bersedia dihubungi untuk menindaklanjuti permintaan ini.</span></label>
    {error && <p className="form-error" role="alert">{error}</p>}
    <button className="button button-red button-wide" type="submit">Lanjut ke WhatsApp <span>↗</span></button>
    <p className="form-note">Pengajuan jadwal akan dikonfirmasi secara manual oleh Mas Erik. Data tidak disimpan di website.</p>
  </form>;
}

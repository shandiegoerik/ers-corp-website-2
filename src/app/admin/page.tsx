"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

type SlideItem = {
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
};

type ArticleItem = {
  category: string;
  tag?: string;
  date: string;
  title: string;
  text: string;
  image: string;
  href?: string;
};

type PopupItem = {
  enabled: boolean;
  image: string;
  title: string;
  text: string;
  ctaText: string;
  ctaHref: string;
};

type SiteInfo = {
  name: string;
  salesName: string;
  whatsapp: string;
  displayPhone: string;
  dealer: string;
  address: string;
  mapsUrl: string;
};

export default function AdminPage() {
  const [pin, setPin] = useState("");
  const [isAuth, setIsAuth] = useState(false);
  const [activeTab, setActiveTab] = useState<"slides" | "articles" | "popup" | "contact" | "security">("slides");
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  // Editable states
  const [site, setSite] = useState<SiteInfo>({
    name: "Info Subaru Jakarta",
    salesName: "Mas Erik Subaru Jakarta",
    whatsapp: "62895420110010",
    displayPhone: "0895 4201 10010",
    dealer: "Plaza Subaru Kebon Jeruk",
    address: "",
    mapsUrl: "",
  });
  const [slides, setSlides] = useState<SlideItem[]>([]);
  const [articles, setArticles] = useState<ArticleItem[]>([]);
  const [popup, setPopup] = useState<PopupItem>({
    enabled: false,
    image: "",
    title: "",
    text: "",
    ctaText: "",
    ctaHref: "",
  });
  const [newPin, setNewPin] = useState("");
  const [uploadingIdx, setUploadingIdx] = useState<string | null>(null);

  // Check cached PIN from session
  useEffect(() => {
    const cachedPin = sessionStorage.getItem("subaru_admin_pin");
    if (cachedPin) {
      setPin(cachedPin);
      fetchContent(cachedPin);
    }
  }, []);

  const fetchContent = async (pinAttempt: string) => {
    setLoading(true);
    try {
      const res = await fetch("/subaru/api/admin/content");
      if (res.ok) {
        const data = await res.json();
        setSite(data.site || {});
        setSlides(data.slides || []);
        setArticles(data.articles || []);
        if (data.popup) setPopup(data.popup);
        setIsAuth(true);
        sessionStorage.setItem("subaru_admin_pin", pinAttempt);
      }
    } catch (err) {
      console.error(err);
      alert("Gagal memuat data dari server.");
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pin) {
      alert("Silakan masukkan PIN Admin.");
      return;
    }
    fetchContent(pin);
  };

  const handleLogout = () => {
    sessionStorage.removeItem("subaru_admin_pin");
    setIsAuth(false);
    setPin("");
  };

  const handleSave = async () => {
    setSaving(true);
    setSaveMessage(null);
    try {
      const res = await fetch("/subaru/api/admin/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pin,
          site,
          slides,
          articles,
          popup,
          newPin: newPin || undefined,
        }),
      });

      const result = await res.json();
      if (!res.ok) {
        setSaveMessage({ type: "error", text: result.error || "Gagal menyimpan perubahan." });
      } else {
        setSaveMessage({ type: "success", text: "Perubahan berhasil disimpan dan live di website!" });
        if (newPin) {
          setPin(newPin);
          sessionStorage.setItem("subaru_admin_pin", newPin);
          setNewPin("");
        }
      }
    } catch (err) {
      console.error(err);
      setSaveMessage({ type: "error", text: "Terjadi kesalahan koneksi ke server." });
    } finally {
      setSaving(false);
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, target: "slide" | "article" | "popup", index: number) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingIdx(`${target}-${index}`);
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/subaru/api/admin/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (res.ok && data.url) {
        if (target === "slide") {
          const updated = [...slides];
          updated[index].image = data.url;
          setSlides(updated);
        } else if (target === "popup") {
          setPopup({ ...popup, image: data.url });
        } else {
          const updated = [...articles];
          updated[index].image = data.url;
          setArticles(updated);
        }
      } else {
        alert(data.error || "Gagal mengunggah gambar.");
      }
    } catch (err) {
      console.error(err);
      alert("Error saat mengunggah gambar.");
    } finally {
      setUploadingIdx(null);
    }
  };

  // Carousel Slide Actions
  const addSlide = () => {
    setSlides([
      ...slides,
      {
        eyebrow: "SLIDE BARU",
        title: "Judul Slide Subaru <em>Baru</em>",
        description: "Tuliskan keterangan promo atau fitur mobil di sini...",
        image: "https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=2200&q=90",
        primaryCtaText: "Hubungi Mas Erik",
        primaryCtaHref: `https://wa.me/${site.whatsapp}?text=Halo%20Mas%20Erik`,
        isExternal: true,
        secondaryCtaText: "Lihat Model",
        secondaryCtaHref: "/model",
        note: "Jakarta & Jabodetabek",
      },
    ]);
  };

  const removeSlide = (idx: number) => {
    if (confirm("Yakin ingin menghapus slide ini?")) {
      setSlides(slides.filter((_, i) => i !== idx));
    }
  };

  // Article / Flyer Actions
  const addArticle = () => {
    setArticles([
      {
        category: "Brosur & Flyer",
        tag: "FLYER",
        date: "NOVEMBER 2026 · UPDATE",
        title: "Judul Flyer / Brosur Baru",
        text: "Keterangan singkat mengenai flyer promo, event test drive, atau paket pembiayaan...",
        image: "https://images.unsplash.com/photo-1551830820-330a71b99659?auto=format&fit=crop&w=1000&q=80",
        href: "/artikel",
      },
      ...articles,
    ]);
  };

  const removeArticle = (idx: number) => {
    if (confirm("Yakin ingin menghapus artikel/flyer ini?")) {
      setArticles(articles.filter((_, i) => i !== idx));
    }
  };

  // Login Gate
  if (!isAuth) {
    return (
      <div style={{ minHeight: "100vh", display: "grid", placeItems: "center", background: "#0c0d10", padding: "20px" }}>
        <div style={{ background: "#16181d", border: "1px solid #2a2d34", borderRadius: "12px", padding: "40px 32px", width: "100%", maxWidth: "420px", color: "#fff", textAlign: "center" }}>
          <div style={{ width: "42px", height: "42px", background: "#d71920", margin: "0 auto 16px", borderRadius: "8px", display: "grid", placeItems: "center", fontWeight: "bold", fontSize: "20px" }}>
            S
          </div>
          <h2 style={{ fontSize: "22px", margin: "0 0 8px" }}>Dashboard Admin</h2>
          <p style={{ color: "#8d9198", fontSize: "13px", margin: "0 0 24px" }}>
            Kelola konten website Info Subaru Jakarta
          </p>

          <form onSubmit={handleLogin}>
            <div style={{ textAlign: "left", marginBottom: "16px" }}>
              <label style={{ display: "block", fontSize: "11px", color: "#c2c5ca", marginBottom: "8px", fontWeight: "bold" }}>
                PIN KEAMANAN
              </label>
              <input
                type="password"
                placeholder="Masukkan PIN (default: 123456)"
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                style={{
                  width: "100%",
                  padding: "12px 14px",
                  background: "#0c0d10",
                  border: "1px solid #3c4048",
                  color: "#fff",
                  borderRadius: "6px",
                  fontSize: "14px",
                  outline: "none",
                }}
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              style={{
                width: "100%",
                padding: "12px",
                background: "#d71920",
                color: "#fff",
                border: "none",
                borderRadius: "6px",
                fontWeight: "bold",
                fontSize: "14px",
                cursor: "pointer",
              }}
            >
              {loading ? "Memverifikasi..." : "Masuk ke Dashboard →"}
            </button>
          </form>

          <small style={{ display: "block", marginTop: "20px", color: "#5d6168", fontSize: "11px" }}>
            PIN default awal: <code>123456</code> (dapat diubah di dalam dashboard).
          </small>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: "100vh", background: "#0c0d10", color: "#e1e3e6", fontFamily: "sans-serif" }}>
      {/* Top Header */}
      <header style={{ borderBottom: "1px solid #23262d", background: "#13151a", padding: "16px 28px", display: "flex", justifyContent: "space-between", alignItems: "center", position: "sticky", top: 0, zIndex: 100 }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <div style={{ width: "32px", height: "32px", background: "#d71920", borderRadius: "6px", display: "grid", placeItems: "center", color: "#fff", fontWeight: "bold" }}>
            S
          </div>
          <div>
            <strong style={{ fontSize: "15px", display: "block", color: "#fff" }}>Info Subaru Jakarta — Admin</strong>
            <small style={{ color: "#7a7e85", fontSize: "11px" }}>Pengaturan Konten &amp; Media Promosi</small>
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <Link
            href="/"
            target="_blank"
            style={{
              padding: "8px 14px",
              background: "#1f2229",
              color: "#fff",
              borderRadius: "6px",
              fontSize: "12px",
              textDecoration: "none",
              border: "1px solid #333742",
            }}
          >
            Buka Website ↗
          </Link>
          <button
            onClick={handleSave}
            disabled={saving}
            style={{
              padding: "8px 18px",
              background: "#d71920",
              color: "#fff",
              borderRadius: "6px",
              fontSize: "12px",
              fontWeight: "bold",
              border: "none",
              cursor: "pointer",
            }}
          >
            {saving ? "Menyimpan..." : "💾 Simpan Perubahan"}
          </button>
          <button
            onClick={handleLogout}
            style={{
              padding: "8px 12px",
              background: "none",
              border: "1px solid #333742",
              color: "#9da0a6",
              borderRadius: "6px",
              fontSize: "12px",
              cursor: "pointer",
            }}
          >
            Keluar
          </button>
        </div>
      </header>

      {/* Main Container */}
      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "28px 20px" }}>
        {/* Notification Alert */}
        {saveMessage && (
          <div
            style={{
              padding: "14px 18px",
              borderRadius: "8px",
              marginBottom: "24px",
              background: saveMessage.type === "success" ? "#143322" : "#40171a",
              border: `1px solid ${saveMessage.type === "success" ? "#236b3f" : "#80222a"}`,
              color: saveMessage.type === "success" ? "#6ee7b7" : "#fca5a5",
              fontSize: "14px",
            }}
          >
            {saveMessage.text}
          </div>
        )}

        {/* Navigation Tabs */}
        <div style={{ display: "flex", gap: "8px", borderBottom: "1px solid #23262d", paddingBottom: "12px", marginBottom: "28px", overflowX: "auto" }}>
          <button
            onClick={() => setActiveTab("slides")}
            style={{
              padding: "10px 18px",
              borderRadius: "6px",
              background: activeTab === "slides" ? "#d71920" : "#16181d",
              color: "#fff",
              border: "none",
              fontSize: "13px",
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            🖼️ Banner Slider (Hero) ({slides.length})
          </button>
          <button
            onClick={() => setActiveTab("articles")}
            style={{
              padding: "10px 18px",
              borderRadius: "6px",
              background: activeTab === "articles" ? "#d71920" : "#16181d",
              color: "#fff",
              border: "none",
              fontSize: "13px",
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            📰 Flyer, Brosur &amp; Event ({articles.length})
          </button>
          <button
            onClick={() => setActiveTab("popup")}
            style={{
              padding: "10px 18px",
              borderRadius: "6px",
              background: activeTab === "popup" ? "#d71920" : "#16181d",
              color: "#fff",
              border: "none",
              fontSize: "13px",
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            📣 Popup Event
          </button>
          <button
            onClick={() => setActiveTab("contact")}
            style={{
              padding: "10px 18px",
              borderRadius: "6px",
              background: activeTab === "contact" ? "#d71920" : "#16181d",
              color: "#fff",
              border: "none",
              fontSize: "13px",
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            👤 Info Kontak &amp; Dealer
          </button>
          <button
            onClick={() => setActiveTab("security")}
            style={{
              padding: "10px 18px",
              borderRadius: "6px",
              background: activeTab === "security" ? "#d71920" : "#16181d",
              color: "#fff",
              border: "none",
              fontSize: "13px",
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            🔒 Keamanan (Ganti PIN)
          </button>
        </div>

        {/* TAB 1: SLIDES */}
        {activeTab === "slides" && (
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
              <div>
                <h3 style={{ margin: "0 0 4px", fontSize: "18px", color: "#fff" }}>Pengaturan Banner Slider (Hero)</h3>
                <p style={{ margin: 0, fontSize: "13px", color: "#8d9198" }}>
                  Kelola gambar latar, judul promosi, dan tombol aksi di slider utama halaman depan.
                </p>
              </div>
              <button
                onClick={addSlide}
                style={{
                  padding: "9px 16px",
                  background: "#1f2229",
                  border: "1px solid #3f4450",
                  color: "#fff",
                  borderRadius: "6px",
                  fontSize: "13px",
                  cursor: "pointer",
                  fontWeight: "bold",
                }}
              >
                + Tambah Slide Baru
              </button>
            </div>

            <div style={{ display: "grid", gap: "20px" }}>
              {slides.map((slide, idx) => (
                <div key={idx} style={{ background: "#16181d", border: "1px solid #282b34", borderRadius: "10px", padding: "20px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px", borderBottom: "1px solid #23262e", paddingBottom: "12px" }}>
                    <strong style={{ color: "#d71920", fontSize: "13px" }}>SLIDE #{idx + 1}</strong>
                    <button
                      onClick={() => removeSlide(idx)}
                      style={{ background: "none", border: "none", color: "#f87171", cursor: "pointer", fontSize: "12px" }}
                    >
                      Hapus Slide ✕
                    </button>
                  </div>

                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                    <div>
                      <label style={{ display: "block", fontSize: "11px", color: "#8d9198", marginBottom: "6px", fontWeight: "bold" }}>
                        EYEBROW / KATEGORI
                      </label>
                      <input
                        type="text"
                        value={slide.eyebrow}
                        onChange={(e) => {
                          const updated = [...slides];
                          updated[idx].eyebrow = e.target.value;
                          setSlides(updated);
                        }}
                        style={{ width: "100%", padding: "10px", background: "#0c0d10", border: "1px solid #2d3039", color: "#fff", borderRadius: "6px", fontSize: "13px" }}
                      />
                    </div>

                    <div>
                      <label style={{ display: "block", fontSize: "11px", color: "#8d9198", marginBottom: "6px", fontWeight: "bold" }}>
                        LABEL WILAYAH / NOTE
                      </label>
                      <input
                        type="text"
                        value={slide.note || ""}
                        onChange={(e) => {
                          const updated = [...slides];
                          updated[idx].note = e.target.value;
                          setSlides(updated);
                        }}
                        style={{ width: "100%", padding: "10px", background: "#0c0d10", border: "1px solid #2d3039", color: "#fff", borderRadius: "6px", fontSize: "13px" }}
                      />
                    </div>
                  </div>

                  <div style={{ marginTop: "14px" }}>
                    <label style={{ display: "block", fontSize: "11px", color: "#8d9198", marginBottom: "6px", fontWeight: "bold" }}>
                      JUDUL SLIDE (Bisa gunakan tag &lt;em&gt; untuk huruf miring)
                    </label>
                    <input
                      type="text"
                      value={slide.title}
                      onChange={(e) => {
                        const updated = [...slides];
                        updated[idx].title = e.target.value;
                        setSlides(updated);
                      }}
                      style={{ width: "100%", padding: "10px", background: "#0c0d10", border: "1px solid #2d3039", color: "#fff", borderRadius: "6px", fontSize: "13px" }}
                    />
                  </div>

                  <div style={{ marginTop: "14px" }}>
                    <label style={{ display: "block", fontSize: "11px", color: "#8d9198", marginBottom: "6px", fontWeight: "bold" }}>
                      DESKRIPSI LENGKAP
                    </label>
                    <textarea
                      rows={2}
                      value={slide.description}
                      onChange={(e) => {
                        const updated = [...slides];
                        updated[idx].description = e.target.value;
                        setSlides(updated);
                      }}
                      style={{ width: "100%", padding: "10px", background: "#0c0d10", border: "1px solid #2d3039", color: "#fff", borderRadius: "6px", fontSize: "13px" }}
                    />
                  </div>

                  {/* Image input and file upload */}
                  <div style={{ marginTop: "14px" }}>
                    <label style={{ display: "block", fontSize: "11px", color: "#8d9198", marginBottom: "6px", fontWeight: "bold" }}>
                      GAMBAR LATAR (URL ATAU UPLOAD LANGSUNG)
                    </label>
                    <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                      <input
                        type="text"
                        value={slide.image}
                        onChange={(e) => {
                          const updated = [...slides];
                          updated[idx].image = e.target.value;
                          setSlides(updated);
                        }}
                        style={{ flex: 1, padding: "10px", background: "#0c0d10", border: "1px solid #2d3039", color: "#fff", borderRadius: "6px", fontSize: "13px" }}
                      />
                      <label style={{ padding: "10px 14px", background: "#252932", border: "1px solid #3c414e", color: "#fff", borderRadius: "6px", fontSize: "12px", cursor: "pointer", whiteSpace: "nowrap" }}>
                        {uploadingIdx === `slide-${idx}` ? "Mengunggah..." : "📁 Upload Foto"}
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleFileUpload(e, "slide", idx)}
                          style={{ display: "none" }}
                        />
                      </label>
                    </div>
                  </div>

                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginTop: "14px" }}>
                    <div>
                      <label style={{ display: "block", fontSize: "11px", color: "#8d9198", marginBottom: "6px", fontWeight: "bold" }}>
                        TOMBOL MERAH (TEKS &amp; LINK)
                      </label>
                      <input
                        type="text"
                        placeholder="Teks tombol"
                        value={slide.primaryCtaText}
                        onChange={(e) => {
                          const updated = [...slides];
                          updated[idx].primaryCtaText = e.target.value;
                          setSlides(updated);
                        }}
                        style={{ width: "100%", padding: "10px", background: "#0c0d10", border: "1px solid #2d3039", color: "#fff", borderRadius: "6px", fontSize: "13px", marginBottom: "6px" }}
                      />
                      <input
                        type="text"
                        placeholder="Link tujuan (WhatsApp / URL)"
                        value={slide.primaryCtaHref}
                        onChange={(e) => {
                          const updated = [...slides];
                          updated[idx].primaryCtaHref = e.target.value;
                          setSlides(updated);
                        }}
                        style={{ width: "100%", padding: "10px", background: "#0c0d10", border: "1px solid #2d3039", color: "#fff", borderRadius: "6px", fontSize: "13px" }}
                      />
                    </div>

                    <div>
                      <label style={{ display: "block", fontSize: "11px", color: "#8d9198", marginBottom: "6px", fontWeight: "bold" }}>
                        TOMBOL KEDUA (TEKS &amp; LINK)
                      </label>
                      <input
                        type="text"
                        placeholder="Teks tombol"
                        value={slide.secondaryCtaText}
                        onChange={(e) => {
                          const updated = [...slides];
                          updated[idx].secondaryCtaText = e.target.value;
                          setSlides(updated);
                        }}
                        style={{ width: "100%", padding: "10px", background: "#0c0d10", border: "1px solid #2d3039", color: "#fff", borderRadius: "6px", fontSize: "13px", marginBottom: "6px" }}
                      />
                      <input
                        type="text"
                        placeholder="Link halaman (/model/forester)"
                        value={slide.secondaryCtaHref}
                        onChange={(e) => {
                          const updated = [...slides];
                          updated[idx].secondaryCtaHref = e.target.value;
                          setSlides(updated);
                        }}
                        style={{ width: "100%", padding: "10px", background: "#0c0d10", border: "1px solid #2d3039", color: "#fff", borderRadius: "6px", fontSize: "13px" }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: ARTICLES & FLYERS */}
        {activeTab === "articles" && (
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
              <div>
                <h3 style={{ margin: "0 0 4px", fontSize: "18px", color: "#fff" }}>Koleksi Flyer, Brosur Event &amp; Artikel</h3>
                <p style={{ margin: 0, fontSize: "13px", color: "#8d9198" }}>
                  Bahan yang diupdate di sini otomatis muncul di halaman utama dan halaman /artikel.
                </p>
              </div>
              <button
                onClick={addArticle}
                style={{
                  padding: "9px 16px",
                  background: "#1f2229",
                  border: "1px solid #3f4450",
                  color: "#fff",
                  borderRadius: "6px",
                  fontSize: "13px",
                  cursor: "pointer",
                  fontWeight: "bold",
                }}
              >
                + Tambah Flyer / Artikel
              </button>
            </div>

            <div style={{ display: "grid", gap: "20px" }}>
              {articles.map((art, idx) => (
                <div key={idx} style={{ background: "#16181d", border: "1px solid #282b34", borderRadius: "10px", padding: "20px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px", borderBottom: "1px solid #23262e", paddingBottom: "12px" }}>
                    <strong style={{ color: "#d71920", fontSize: "13px" }}>KONTEN #{idx + 1}</strong>
                    <button
                      onClick={() => removeArticle(idx)}
                      style={{ background: "none", border: "none", color: "#f87171", cursor: "pointer", fontSize: "12px" }}
                    >
                      Hapus Konten ✕
                    </button>
                  </div>

                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                    <div>
                      <label style={{ display: "block", fontSize: "11px", color: "#8d9198", marginBottom: "6px", fontWeight: "bold" }}>
                        KATEGORI (Contoh: Event &amp; Promo / Brosur &amp; Flyer / Edukasi)
                      </label>
                      <input
                        type="text"
                        value={art.category}
                        onChange={(e) => {
                          const updated = [...articles];
                          updated[idx].category = e.target.value;
                          setArticles(updated);
                        }}
                        style={{ width: "100%", padding: "10px", background: "#0c0d10", border: "1px solid #2d3039", color: "#fff", borderRadius: "6px", fontSize: "13px" }}
                      />
                    </div>

                    <div>
                      <label style={{ display: "block", fontSize: "11px", color: "#8d9198", marginBottom: "6px", fontWeight: "bold" }}>
                        TANGGAL / PERIODE
                      </label>
                      <input
                        type="text"
                        value={art.date}
                        onChange={(e) => {
                          const updated = [...articles];
                          updated[idx].date = e.target.value;
                          setArticles(updated);
                        }}
                        style={{ width: "100%", padding: "10px", background: "#0c0d10", border: "1px solid #2d3039", color: "#fff", borderRadius: "6px", fontSize: "13px" }}
                      />
                    </div>
                  </div>

                  <div style={{ marginTop: "14px" }}>
                    <label style={{ display: "block", fontSize: "11px", color: "#8d9198", marginBottom: "6px", fontWeight: "bold" }}>
                      JUDUL FLYER / ARTIKEL
                    </label>
                    <input
                      type="text"
                      value={art.title}
                      onChange={(e) => {
                        const updated = [...articles];
                        updated[idx].title = e.target.value;
                        setArticles(updated);
                      }}
                      style={{ width: "100%", padding: "10px", background: "#0c0d10", border: "1px solid #2d3039", color: "#fff", borderRadius: "6px", fontSize: "13px" }}
                    />
                  </div>

                  <div style={{ marginTop: "14px" }}>
                    <label style={{ display: "block", fontSize: "11px", color: "#8d9198", marginBottom: "6px", fontWeight: "bold" }}>
                      RINGKASAN / PENJELASAN FLYER
                    </label>
                    <textarea
                      rows={3}
                      value={art.text}
                      onChange={(e) => {
                        const updated = [...articles];
                        updated[idx].text = e.target.value;
                        setArticles(updated);
                      }}
                      style={{ width: "100%", padding: "10px", background: "#0c0d10", border: "1px solid #2d3039", color: "#fff", borderRadius: "6px", fontSize: "13px" }}
                    />
                  </div>

                  {/* Image / Flyer Upload */}
                  <div style={{ marginTop: "14px" }}>
                    <label style={{ display: "block", fontSize: "11px", color: "#8d9198", marginBottom: "6px", fontWeight: "bold" }}>
                      GAMBAR FLYER / BROSUR (URL ATAU UPLOAD DARI PC)
                    </label>
                    <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                      <input
                        type="text"
                        value={art.image}
                        onChange={(e) => {
                          const updated = [...articles];
                          updated[idx].image = e.target.value;
                          setArticles(updated);
                        }}
                        style={{ flex: 1, padding: "10px", background: "#0c0d10", border: "1px solid #2d3039", color: "#fff", borderRadius: "6px", fontSize: "13px" }}
                      />
                      <label style={{ padding: "10px 14px", background: "#252932", border: "1px solid #3c414e", color: "#fff", borderRadius: "6px", fontSize: "12px", cursor: "pointer", whiteSpace: "nowrap" }}>
                        {uploadingIdx === `article-${idx}` ? "Mengunggah..." : "📁 Upload Flyer"}
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleFileUpload(e, "article", idx)}
                          style={{ display: "none" }}
                        />
                      </label>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: CONTACT & DEALER */}
                {activeTab === "popup" && (
          <div style={{ background: "#16181d", border: "1px solid #282b34", borderRadius: "10px", padding: "24px" }}>
            <h3 style={{ margin: "0 0 4px", fontSize: "18px", color: "#fff" }}>Popup Info Event</h3>
            <p style={{ margin: "0 0 20px", fontSize: "13px", color: "#8d9198" }}>
              Popup ini muncul saat pengunjung masuk website. Isi gambar event, judul, dan keterangan, lalu aktifkan. Pengunjung bisa menutupnya dengan tombol ×.
            </p>
            <label style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "13px", color: "#fff", marginBottom: "18px", cursor: "pointer" }}>
              <input type="checkbox" checked={popup.enabled} onChange={(e) => setPopup({ ...popup, enabled: e.target.checked })} />
              Aktifkan popup event
            </label>
            {popup.image && (
              <img src={popup.image} alt="Preview popup" style={{ width: "100%", maxHeight: "260px", objectFit: "contain", background: "#0c0d10", border: "1px solid #2d3039", borderRadius: "6px", marginBottom: "16px" }} />
            )}
            <div style={{ marginBottom: "16px" }}>
              <label style={{ display: "block", fontSize: "11px", color: "#8d9198", marginBottom: "6px", fontWeight: "bold" }}>GAMBAR EVENT (URL)</label>
              <input type="text" value={popup.image} onChange={(e) => setPopup({ ...popup, image: e.target.value })} style={{ width: "100%", padding: "10px", background: "#0c0d10", border: "1px solid #2d3039", color: "#fff", borderRadius: "6px", fontSize: "13px" }} />
              <label style={{ display: "inline-block", marginTop: "10px", padding: "8px 14px", background: "#23262d", color: "#fff", borderRadius: "6px", fontSize: "12px", cursor: "pointer" }}>
                {uploadingIdx === "popup-0" ? "Mengunggah..." : "Upload Gambar"}
                <input type="file" accept="image/*" style={{ display: "none" }} onChange={(e) => handleFileUpload(e, "popup", 0)} />
              </label>
            </div>
            <div style={{ marginBottom: "16px" }}>
              <label style={{ display: "block", fontSize: "11px", color: "#8d9198", marginBottom: "6px", fontWeight: "bold" }}>JUDUL POPUP</label>
              <input type="text" value={popup.title} onChange={(e) => setPopup({ ...popup, title: e.target.value })} style={{ width: "100%", padding: "10px", background: "#0c0d10", border: "1px solid #2d3039", color: "#fff", borderRadius: "6px", fontSize: "13px" }} />
            </div>
            <div style={{ marginBottom: "16px" }}>
              <label style={{ display: "block", fontSize: "11px", color: "#8d9198", marginBottom: "6px", fontWeight: "bold" }}>KETERANGAN</label>
              <textarea rows={3} value={popup.text} onChange={(e) => setPopup({ ...popup, text: e.target.value })} style={{ width: "100%", padding: "10px", background: "#0c0d10", border: "1px solid #2d3039", color: "#fff", borderRadius: "6px", fontSize: "13px" }} />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
              <div>
                <label style={{ display: "block", fontSize: "11px", color: "#8d9198", marginBottom: "6px", fontWeight: "bold" }}>TEKS TOMBOL</label>
                <input type="text" value={popup.ctaText} onChange={(e) => setPopup({ ...popup, ctaText: e.target.value })} style={{ width: "100%", padding: "10px", background: "#0c0d10", border: "1px solid #2d3039", color: "#fff", borderRadius: "6px", fontSize: "13px" }} />
              </div>
              <div>
                <label style={{ display: "block", fontSize: "11px", color: "#8d9198", marginBottom: "6px", fontWeight: "bold" }}>LINK TOMBOL</label>
                <input type="text" value={popup.ctaHref} onChange={(e) => setPopup({ ...popup, ctaHref: e.target.value })} style={{ width: "100%", padding: "10px", background: "#0c0d10", border: "1px solid #2d3039", color: "#fff", borderRadius: "6px", fontSize: "13px" }} />
              </div>
            </div>
          </div>
        )}

        {activeTab === "contact" && (
          <div style={{ background: "#16181d", border: "1px solid #282b34", borderRadius: "10px", padding: "24px" }}>
            <h3 style={{ margin: "0 0 4px", fontSize: "18px", color: "#fff" }}>Informasi Kontak Sales &amp; Showroom</h3>
            <p style={{ margin: "0 0 20px", fontSize: "13px", color: "#8d9198" }}>
              Data ini terhubung ke seluruh tombol WhatsApp, link kontak, dan footer website.
            </p>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
              <div>
                <label style={{ display: "block", fontSize: "11px", color: "#8d9198", marginBottom: "6px", fontWeight: "bold" }}>
                  NAMA SALES PERSONA
                </label>
                <input
                  type="text"
                  value={site.salesName}
                  onChange={(e) => setSite({ ...site, salesName: e.target.value })}
                  style={{ width: "100%", padding: "10px", background: "#0c0d10", border: "1px solid #2d3039", color: "#fff", borderRadius: "6px", fontSize: "13px" }}
                />
              </div>

              <div>
                <label style={{ display: "block", fontSize: "11px", color: "#8d9198", marginBottom: "6px", fontWeight: "bold" }}>
                  NOMOR WHATSAPP (Format angka 62xxx)
                </label>
                <input
                  type="text"
                  value={site.whatsapp}
                  onChange={(e) => setSite({ ...site, whatsapp: e.target.value })}
                  style={{ width: "100%", padding: "10px", background: "#0c0d10", border: "1px solid #2d3039", color: "#fff", borderRadius: "6px", fontSize: "13px" }}
                />
              </div>

              <div>
                <label style={{ display: "block", fontSize: "11px", color: "#8d9198", marginBottom: "6px", fontWeight: "bold" }}>
                  NOMOR TAMPILAN (Contoh: 0895 4201 10010)
                </label>
                <input
                  type="text"
                  value={site.displayPhone}
                  onChange={(e) => setSite({ ...site, displayPhone: e.target.value })}
                  style={{ width: "100%", padding: "10px", background: "#0c0d10", border: "1px solid #2d3039", color: "#fff", borderRadius: "6px", fontSize: "13px" }}
                />
              </div>

              <div>
                <label style={{ display: "block", fontSize: "11px", color: "#8d9198", marginBottom: "6px", fontWeight: "bold" }}>
                  NAMA SHOWROOM / DEALER
                </label>
                <input
                  type="text"
                  value={site.dealer}
                  onChange={(e) => setSite({ ...site, dealer: e.target.value })}
                  style={{ width: "100%", padding: "10px", background: "#0c0d10", border: "1px solid #2d3039", color: "#fff", borderRadius: "6px", fontSize: "13px" }}
                />
              </div>
            </div>

            <div style={{ marginTop: "16px" }}>
              <label style={{ display: "block", fontSize: "11px", color: "#8d9198", marginBottom: "6px", fontWeight: "bold" }}>
                ALAMAT LENGKAP SHOWROOM
              </label>
              <textarea
                rows={2}
                value={site.address}
                onChange={(e) => setSite({ ...site, address: e.target.value })}
                style={{ width: "100%", padding: "10px", background: "#0c0d10", border: "1px solid #2d3039", color: "#fff", borderRadius: "6px", fontSize: "13px" }}
              />
            </div>

            <div style={{ marginTop: "16px" }}>
              <label style={{ display: "block", fontSize: "11px", color: "#8d9198", marginBottom: "6px", fontWeight: "bold" }}>
                LINK GOOGLE MAPS
              </label>
              <input
                type="text"
                value={site.mapsUrl}
                onChange={(e) => setSite({ ...site, mapsUrl: e.target.value })}
                style={{ width: "100%", padding: "10px", background: "#0c0d10", border: "1px solid #2d3039", color: "#fff", borderRadius: "6px", fontSize: "13px" }}
              />
            </div>
          </div>
        )}

        {/* TAB 4: SECURITY */}
        {activeTab === "security" && (
          <div style={{ background: "#16181d", border: "1px solid #282b34", borderRadius: "10px", padding: "24px", maxWidth: "450px" }}>
            <h3 style={{ margin: "0 0 4px", fontSize: "18px", color: "#fff" }}>Keamanan Dashboard</h3>
            <p style={{ margin: "0 0 20px", fontSize: "13px", color: "#8d9198" }}>
              Ganti PIN untuk membatasi siapa saja yang berhak mengubah konten website ini.
            </p>

            <div>
              <label style={{ display: "block", fontSize: "11px", color: "#8d9198", marginBottom: "6px", fontWeight: "bold" }}>
                PIN BARU
              </label>
              <input
                type="password"
                placeholder="Masukkan PIN baru"
                value={newPin}
                onChange={(e) => setNewPin(e.target.value)}
                style={{ width: "100%", padding: "10px", background: "#0c0d10", border: "1px solid #2d3039", color: "#fff", borderRadius: "6px", fontSize: "13px", marginBottom: "16px" }}
              />
              <button
                onClick={handleSave}
                disabled={!newPin || saving}
                style={{
                  padding: "10px 18px",
                  background: "#d71920",
                  color: "#fff",
                  borderRadius: "6px",
                  fontSize: "13px",
                  fontWeight: "bold",
                  border: "none",
                  cursor: !newPin ? "not-allowed" : "pointer",
                }}
              >
                Simpan PIN Baru
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

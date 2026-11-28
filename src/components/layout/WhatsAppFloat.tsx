"use client";

import { useState } from "react";
import { createWhatsAppUrl } from "@/lib/whatsapp";

const QUICK = [
  "Halo Mas Erik, saya mau jadwal test drive Subaru.",
  "Halo Mas Erik, saya mau tanya harga dan stok Subaru.",
  "Halo Mas Erik, saya mau simulasi kredit Subaru.",
];

export function WhatsAppFloat() {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");

  const send = (msg: string) => {
    const m = msg.trim();
    if (!m) return;
    window.open(createWhatsAppUrl(m), "_blank", "noopener");
  };

  return (
    <>
      {open && (
        <div className="wa-chat" role="dialog" aria-label="Chat WhatsApp Erik">
          <div className="wa-chat-head">
            <div>
              <strong>Erik — Subaru Consultant</strong>
              <span>Online · Plaza Subaru Kebon Jeruk</span>
            </div>
            <button className="wa-chat-close" type="button" aria-label="Tutup chat" onClick={() => setOpen(false)}>
              ×
            </button>
          </div>
          <div className="wa-chat-body">
            <div className="wa-bubble">
              Halo! Saya Erik, Subaru Consultant. Mau tanya model, harga, promo, atau jadwal test drive? Tulis pesanmu di bawah, nanti langsung terkirim ke WhatsApp saya.
            </div>
            <div className="wa-quick">
              {QUICK.map((q) => (
                <button key={q} type="button" onClick={() => send(q)}>
                  {q.includes("test drive") ? "Test Drive" : q.includes("kredit") ? "Simulasi Kredit" : "Harga & Stok"}
                </button>
              ))}
            </div>
          </div>
          <div className="wa-chat-foot">
            <input
              type="text"
              placeholder="Tulis pesan..."
              aria-label="Tulis pesan WhatsApp"
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") send(text);
              }}
            />
            <button type="button" onClick={() => send(text)}>
              Kirim
            </button>
          </div>
        </div>
      )}
      <button
        className="wa-float"
        type="button"
        aria-label="Buka chat WhatsApp Erik"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <svg viewBox="0 0 32 32" width="28" height="28" fill="currentColor" aria-hidden="true">
          <path d="M16 3C8.8 3 3 8.8 3 16c0 2.3.6 4.5 1.7 6.5L3 29l6.7-1.7C11.6 28.3 13.8 29 16 29c7.2 0 13-5.8 13-13S23.2 3 16 3zm0 23.7c-1.9 0-3.8-.5-5.4-1.5l-.4-.2-4 1 1.1-3.9-.3-.4C5.9 19.9 5.3 18 5.3 16 5.3 10.1 10.1 5.3 16 5.3S26.7 10.1 26.7 16 21.9 26.7 16 26.7zm5.9-8c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.2-1.4-.5-2.6-1.6-1-.9-1.6-1.9-1.8-2.2-.2-.3 0-.5.1-.6l.5-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.2.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.9-.8 2.1-1.5.3-.8.3-1.4.2-1.5-.1-.2-.3-.2-.6-.4z" />
        </svg>
        <span className="wa-float-label">Chat Erik</span>
      </button>
    </>
  );
}

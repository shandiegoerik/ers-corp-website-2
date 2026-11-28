"use client";

import { useEffect, useState } from "react";

type Popup = {
  enabled: boolean;
  image: string;
  title: string;
  text: string;
  ctaText: string;
  ctaHref: string;
};

export function EventPopup() {
  const [popup, setPopup] = useState<Popup | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch("/subaru/api/admin/content")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (cancelled || !data?.popup?.enabled) return;
        const p: Popup = data.popup;
        const key = `subaru_popup_seen_${p.title}_${p.image}`;
        if (sessionStorage.getItem(key)) return;
        setPopup(p);
        const t = setTimeout(() => setVisible(true), 600);
        return () => clearTimeout(t);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!visible) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  });

  const close = () => {
    if (popup) sessionStorage.setItem(`subaru_popup_seen_${popup.title}_${popup.image}`, "1");
    setVisible(false);
  };

  if (!popup || !visible) return null;

  return (
    <div className="event-popup-backdrop" onClick={close} role="presentation">
      <div className="event-popup" role="dialog" aria-modal="true" aria-label={popup.title} onClick={(e) => e.stopPropagation()}>
        <button className="event-popup-close" type="button" aria-label="Tutup popup" onClick={close}>
          ×
        </button>
        {popup.image && <img className="event-popup-image" src={popup.image} alt={popup.title} />}
        <div className="event-popup-body">
          <span className="eyebrow">INFO EVENT</span>
          <h2>{popup.title}</h2>
          {popup.text && <p>{popup.text}</p>}
          {popup.ctaText && popup.ctaHref && (
            <a className="button button-red" href={popup.ctaHref} target={popup.ctaHref.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
              {popup.ctaText} <span>↗</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

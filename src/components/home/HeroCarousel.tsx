"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { createWhatsAppUrl, defaultWhatsAppMessage } from "@/lib/whatsapp";

export type HeroSlide = {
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

const defaultSlides: HeroSlide[] = [
  {
    eyebrow: "INFO SUBARU JAKARTA",
    title: "Temukan Subaru yang tepat untuk <em>setiap perjalanan.</em>",
    description:
      "Kenali model, teknologi, dan program Subaru. Konsultasikan kebutuhan Anda langsung dengan Mas Erik di Plaza Subaru Kebon Jeruk.",
    image: "https://inging.s3-ap-southeast-1.amazonaws.com/website/vehicles/img_1_the_all-new_forester.png",
    primaryCtaText: "Konsultasi via WhatsApp",
    primaryCtaHref: createWhatsAppUrl(defaultWhatsAppMessage),
    isExternal: true,
    secondaryCtaText: "Lihat Model Subaru",
    secondaryCtaHref: "/model",
    note: "Jakarta & Jabodetabek",
  },
  {
    eyebrow: "FAMILY & ADVENTURE SUV",
    title: "Kenyamanan dan ketangguhan <em>tanpa kompromi.</em>",
    description:
      "All-New Forester & Crosstrek dengan Symmetrical All-Wheel Drive dan EyeSight Driver Assist. Selalu siap untuk rutinitas harian dan ekspedisi keluarga.",
    image: "https://inging.s3-ap-southeast-1.amazonaws.com/website/vehicles/img_1_crosstrek.png",
    primaryCtaText: "Booking Test Drive SUV",
    primaryCtaHref: "/test-drive",
    isExternal: false,
    secondaryCtaText: "Eksplor Forester",
    secondaryCtaHref: "/model/forester",
    note: "Unit Test Drive Siap Di Showroom",
  },
  {
    eyebrow: "MOTORSPORT DNA",
    title: "Sensasi performa murni <em>dalam setiap tarikan gas.</em>",
    description:
      "All-New WRX & BRZ memadukan Boxer Engine turbo dan distribusi bobot presisi. Membawa adrenalin sirkuit ke jalan raya dengan pengendalian maksimal.",
    image: "https://inging.s3-ap-southeast-1.amazonaws.com/website/vehicles/img_1_wrx.png",
    primaryCtaText: "Tanya Penawaran WRX & BRZ",
    primaryCtaHref: createWhatsAppUrl("Halo Mas Erik, saya tertarik dengan informasi harga dan promo Subaru WRX / BRZ."),
    isExternal: true,
    secondaryCtaText: "Detail Subaru WRX",
    secondaryCtaHref: "/model/wrx",
    note: "Simulasi Kredit & Diskon Khusus",
  },
  {
    eyebrow: "PROGRAM EKSKLUSIF SHOWROOM",
    title: "Penawaran promo terbaik <em>Plaza Subaru Kebon Jeruk.</em>",
    description:
      "Dapatkan paket pembiayaan bunga 0%, skema DP ringan, garansi resmi 3 tahun, serta paket free service berkala selama masa promo.",
    image: "https://inging.s3-ap-southeast-1.amazonaws.com/website/vehicles/img_1_brz.png",
    primaryCtaText: "Klaim Promo Bulan Ini",
    primaryCtaHref: createWhatsAppUrl("Halo Mas Erik, saya ingin info promo dan paket kredit Subaru bulan ini."),
    isExternal: true,
    secondaryCtaText: "Lihat Semua Promo",
    secondaryCtaHref: "/promo",
    note: "Promo Berlaku Terbatas",
  },
];

export function HeroCarousel({ slides = defaultSlides }: { slides?: HeroSlide[] }) {
  const activeSlides = slides && slides.length > 0 ? slides : defaultSlides;
  const [current, setCurrent] = useState(0);
  const total = activeSlides.length;

  const nextSlide = useCallback(() => {
    setCurrent((prev) => (prev + 1) % total);
  }, [total]);

  const prevSlide = useCallback(() => {
    setCurrent((prev) => (prev - 1 + total) % total);
  }, [total]);

  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 6000);
    return () => clearInterval(timer);
  }, [nextSlide]);

  const cur = activeSlides[current] || activeSlides[0];

  return (
    <section className="hero hero-carousel">
      {/* Background Slides */}
      {activeSlides.map((slide, index) => (
        <div
          key={index}
          className={`hero-slide-bg ${index === current ? "active" : ""}`}
          style={{ backgroundImage: `url(${slide.image})` }}
          suppressHydrationWarning
          aria-hidden={index !== current}
        />
      ))}

      {/* Main Slide Content */}
      <div className="container hero-content">
        <span className="eyebrow eyebrow-light">
          {cur.eyebrow} <i />
        </span>
        <h1 dangerouslySetInnerHTML={{ __html: cur.title }} />
        <p>{cur.description}</p>

        <div className="hero-actions">
          {cur.isExternal ? (
            <a
              className="button button-red"
              href={cur.primaryCtaHref}
              target="_blank"
              rel="noreferrer"
            >
              {cur.primaryCtaText} <span>↗</span>
            </a>
          ) : (
            <Link className="button button-red" href={cur.primaryCtaHref}>
              {cur.primaryCtaText} <span>→</span>
            </Link>
          )}

          <Link className="button button-outline" href={cur.secondaryCtaHref}>
            {cur.secondaryCtaText} <span>↓</span>
          </Link>
        </div>

        <div className="hero-note">
          <span className="hero-line" />
          <span>{cur.note || "Jakarta & Jabodetabek"}</span>
        </div>
      </div>

      {/* Carousel Controls */}
      <div className="hero-carousel-controls">
        <button
          type="button"
          onClick={prevSlide}
          className="carousel-arrow"
          aria-label="Previous slide"
        >
          ‹
        </button>

        <div className="carousel-dots">
          {activeSlides.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setCurrent(idx)}
              className={`carousel-dot ${idx === current ? "active" : ""}`}
              aria-label={`Slide ${idx + 1}`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={nextSlide}
          className="carousel-arrow"
          aria-label="Next slide"
        >
          ›
        </button>
      </div>

      {/* Slide counter */}
      <div className="hero-counter">
        <span>0{current + 1}</span> / 0{total}
      </div>

      <div className="hero-scroll">
        SCROLL TO EXPLORE <span>↓</span>
      </div>
    </section>
  );
}

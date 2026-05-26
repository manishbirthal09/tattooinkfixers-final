import { useEffect, useState } from "react";
// BLACK & GREY REALISM
import bgr1 from "../assets/webp/Black&Gray-Reasim/black-grey-realism-tattoo-noida-1.webp";
import bgr2 from "../assets/webp/Black&Gray-Reasim/black-grey-realism-tattoo-noida-2.webp";
import bgr3 from "../assets/webp/Black&Gray-Reasim/black-grey-realism-tattoo-noida-3.webp";
import bgr4 from "../assets/webp/Black&Gray-Reasim/black-grey-realism-tattoo-noida-4.webp";
import bgr5 from "../assets/webp/Black&Gray-Reasim/black-grey-realism-tattoo-noida-5.webp";
import bgr6 from "../assets/webp/Black&Gray-Reasim/black-grey-realism-tattoo-noida-6.webp";
import bgr7 from "../assets/webp/Black&Gray-Reasim/black-grey-realism-tattoo-noida-7.webp";
import bgr8 from "../assets/webp/Black&Gray-Reasim/black-grey-realism-tattoo-noida-8.webp";

// BLACK & GREY SMALL
import bgs1 from "../assets/webp/Black&gray-small/black-grey-small-tattoo-noida-1.webp";
import bgs2 from "../assets/webp/Black&gray-small/black-grey-small-tattoo-noida-2.webp";
import bgs3 from "../assets/webp/Black&gray-small/black-grey-small-tattoo-noida-3.webp";
import bgs4 from "../assets/webp/Black&gray-small/black-grey-small-tattoo-noida-4.webp";
import bgs5 from "../assets/webp/Black&gray-small/black-grey-small-tattoo-noida-5.webp";

// COLOUR
import col1 from "../assets/webp/Colour/colour-tattoo-noida-1.webp";
import col2 from "../assets/webp/Colour/colour-tattoo-noida-2.webp";
import col3 from "../assets/webp/Colour/colour-tattoo-noida-3.webp";
import col4 from "../assets/webp/Colour/colour-tattoo-noida-4.webp";
import col5 from "../assets/webp/Colour/colour-tattoo-noida-5.webp";
import col6 from "../assets/webp/Colour/colour-tattoo-noida-6.webp";
import col7 from "../assets/webp/Colour/colour-tattoo-noida-7.webp";
import col8 from "../assets/webp/Colour/colour-tattoo-noida-8.webp";

// FINELINE + MANDALA
import fin1 from "../assets/webp/Fineline+mandala/fineline-mandala-tattoo-noida-1.webp";
import fin2 from "../assets/webp/Fineline+mandala/fineline-mandala-tattoo-noida-2.webp";
import fin3 from "../assets/webp/Fineline+mandala/fineline-mandala-tattoo-noida-3.webp";
import fin4 from "../assets/webp/Fineline+mandala/fineline-mandala-tattoo-noida-4.webp";
import fin5 from "../assets/webp/Fineline+mandala/fineline-mandala-tattoo-noida-5.webp";
import fin6 from "../assets/webp/Fineline+mandala/fineline-mandala-tattoo-noida-6.webp";
import fin7 from "../assets/webp/Fineline+mandala/fineline-mandala-tattoo-noida-7.webp";
import fin8 from "../assets/webp/Fineline+mandala/fineline-mandala-tattoo-noida-8.webp";

// FLORAL TATTOO
import flo1 from "../assets/webp/Floral-tattoo/floral-tattoo-noida-1.webp";
import flo2 from "../assets/webp/Floral-tattoo/floral-tattoo-noida-2.webp";
import flo3 from "../assets/webp/Floral-tattoo/floral-tattoo-noida-3.webp";
import flo4 from "../assets/webp/Floral-tattoo/floral-tattoo-noida-4.webp";
import flo5 from "../assets/webp/Floral-tattoo/floral-tattoo-noida-5.webp";
import flo6 from "../assets/webp/Floral-tattoo/floral-tattoo-noida-6.webp";
import flo7 from "../assets/webp/Floral-tattoo/floral-tattoo-noida-7.webp";
import flo8 from "../assets/webp/Floral-tattoo/floral-tattoo-noida-8.webp";

// HAND TATTOO
import han1 from "../assets/webp/hand-tattoo/hand-tattoo-noida-1.webp";
import han2 from "../assets/webp/hand-tattoo/hand-tattoo-noida-2.webp";
import han3 from "../assets/webp/hand-tattoo/hand-tattoo-noida-3.webp";
import han4 from "../assets/webp/hand-tattoo/hand-tattoo-noida-4.webp";

// FLASH TATTOO
import fla1 from "../assets/webp/Flash-tattoo/flash-tattoo-noida-1.webp";
import fla2 from "../assets/webp/Flash-tattoo/flash-tattoo-noida-2.webp";
import fla3 from "../assets/webp/Flash-tattoo/flash-tattoo-noida-3.webp";
import fla4 from "../assets/webp/Flash-tattoo/flash-tattoo-noida-4.webp";
import fla5 from "../assets/webp/Flash-tattoo/flash-tattoo-noida-5.webp";
import fla6 from "../assets/webp/Flash-tattoo/flash-tattoo-noida-6.webp";
import fla7 from "../assets/webp/Flash-tattoo/flash-tattoo-noida-7.webp";
import fla8 from "../assets/webp/Flash-tattoo/flash-tattoo-noida-8.webp";

// HINDI CALLIGRAPHY
import hin1 from "../assets/webp/hinid-callighphy/hindi-calligraphy-tattoo-noida-1.webp";
import hin2 from "../assets/webp/hinid-callighphy/hindi-calligraphy-tattoo-noida-2.webp";
import hin3 from "../assets/webp/hinid-callighphy/hindi-calligraphy-tattoo-noida-3.webp";
import hin4 from "../assets/webp/hinid-callighphy/hindi-calligraphy-tattoo-noida-4.webp";
import hin5 from "../assets/webp/hinid-callighphy/hindi-calligraphy-tattoo-noida-5.webp";
import hin6 from "../assets/webp/hinid-callighphy/hindi-calligraphy-tattoo-noida-6.webp";
import hin7 from "../assets/webp/hinid-callighphy/hindi-calligraphy-tattoo-noida-7.webp";
import hin8 from "../assets/webp/hinid-callighphy/hindi-calligraphy-tattoo-noida-8.webp";

// MATCHING
import mat1 from "../assets/webp/matching/matching-tattoo-noida-1.webp";
import mat2 from "../assets/webp/matching/matching-tattoo-noida-2.webp";
import mat3 from "../assets/webp/matching/matching-tattoo-noida-3.webp";
import mat4 from "../assets/webp/matching/matching-tattoo-noida-4.webp";
import mat5 from "../assets/webp/matching/matching-tattoo-noida-5.webp";
import mat6 from "../assets/webp/matching/matching-tattoo-noida-6.webp";
import mat7 from "../assets/webp/matching/matching-tattoo-noida-7.webp";
import mat8 from "../assets/webp/matching/matching-tattoo-noida-8.webp";

// MINIMAL
import min1 from "../assets/webp/minimal/minimal-tattoo-noida-1.webp";
import min2 from "../assets/webp/minimal/minimal-tattoo-noida-2.webp";
import min3 from "../assets/webp/minimal/minimal-tattoo-noida-3.webp";
import min4 from "../assets/webp/minimal/minimal-tattoo-noida-4.webp";

// SCRIPTED TATTOO
import scr1 from "../assets/webp/scripted-tattoo/scripted-tattoo-noida-1.webp";
import scr2 from "../assets/webp/scripted-tattoo/scripted-tattoo-noida-2.webp";
import scr3 from "../assets/webp/scripted-tattoo/scripted-tattoo-noida-3.webp";
import scr4 from "../assets/webp/scripted-tattoo/scripted-tattoo-noida-4.webp";
import scr5 from "../assets/webp/scripted-tattoo/scripted-tattoo-noida-5.webp";
import scr6 from "../assets/webp/scripted-tattoo/scripted-tattoo-noida-6.webp";
import scr7 from "../assets/webp/scripted-tattoo/scripted-tattoo-noida-7.webp";
import scr8 from "../assets/webp/scripted-tattoo/scripted-tattoo-noida-8.webp";

// TRIBAL + ARMBAND
import tri1 from "../assets/webp/tribal+armband/tribal-armband-tattoo-noida-1.webp";
import tri2 from "../assets/webp/tribal+armband/tribal-armband-tattoo-noida-2.webp";
import tri3 from "../assets/webp/tribal+armband/tribal-armband-tattoo-noida-3.webp";
import tri4 from "../assets/webp/tribal+armband/tribal-armband-tattoo-noida-4.webp";
import tri5 from "../assets/webp/tribal+armband/tribal-armband-tattoo-noida-5.webp";
import tri6 from "../assets/webp/tribal+armband/tribal-armband-tattoo-noida-6.webp";
import tri7 from "../assets/webp/tribal+armband/tribal-armband-tattoo-noida-7.webp";
import tri8 from "../assets/webp/tribal+armband/tribal-armband-tattoo-noida-8.webp";

// PIERCING
import piercing1 from "../assets/webp/piercing-noida-1.webp";
import piercing2 from "../assets/webp/piercing-noida-2.webp";
import piercing3 from "../assets/webp/piercing-noida-3.webp";
import piercing4 from "../assets/webp/piercing-noida-4.webp";
import piercing5 from "../assets/webp/piercing-noida-5.webp";
import piercing6 from "../assets/webp/piercing-noida-6.webp";
import piercing7 from "../assets/webp/piercing-noida-7.webp";
import piercing8 from "../assets/webp/piercing-noida-8.webp";


const TATTOO_CATEGORIES = [
  {
    name: "Black & Grey Realism",
    cover: bgr1,
    photos: [bgr1, bgr2, bgr3, bgr4, bgr5, bgr6, bgr7, bgr8],
  },
  {
    name: "Black & Grey Small",
    cover: bgs1,
    photos: [bgs1, bgs2, bgs3, bgs4, bgs5],
  },
  {
    name: "Colour",
    cover: col1,
    photos: [col1, col2, col3, col4, col5, col6, col7, col8],
  },
  {
    name: "Fineline + Mandala",
    cover: fin7,
    photos: [fin1, fin2, fin3, fin4, fin5, fin6, fin7, fin8],
  },
  {
    name: "Flash Tattoo",
    cover: fla5,
    photos: [fla1, fla2, fla3, fla4, fla5, fla6, fla7, fla8],
  },
  {
    name: "Floral Tattoo",
    cover: flo1,
    photos: [flo1, flo2, flo3, flo4, flo5, flo6, flo7, flo8],
  },
  {
    name: "Hand Tattoos",
    cover: han1,
    photos: [han1, han2, han3, han4],
  },
  {
    name: "Hindi Calligraphy",
    cover: hin1,
    photos: [hin1, hin2, hin3, hin4, hin5, hin6, hin7, hin8],
  },
  {
    name: "Matching",
    cover: mat1,
    photos: [mat1, mat2, mat3, mat4, mat5, mat6, mat7, mat8],
  },
  {
    name: "Minimal",
    cover: min1,
    photos: [min1, min2, min3, min4],
  },
  {
    name: "Scripted Tattoos",
    cover: scr1,
    photos: [scr1, scr2, scr3, scr4, scr5, scr6, scr7, scr8],
  },
  {
    name: "Tribal + Armband",
    cover: tri4,
    photos: [tri1, tri2, tri3, tri4, tri5, tri6, tri7, tri8],
  },
];

const PIERCING_PHOTOS = [
  piercing1,
  piercing2,
  piercing3,
  piercing4,
  piercing5,
  piercing6,
  piercing7,
  piercing8,
];

type Tab = "tattoo" | "piercing";

export function Gallery() {
  const [tab, setTab] = useState<Tab>("tattoo");
  const [openCat, setOpenCat] = useState<number | null>(null);
  const [lightbox, setLightbox] = useState<{ list: string[]; i: number } | null>(null);
  
  // const handleTabChange = useCallback((t: Tab) => {
  //   setLightbox(null);
  //   setOpenCat(null);
  //   setTab(t);
  //   document.body.style.overflow = "";
  // }, []);
  // keyboard navigation for lightbox
  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
      if (e.key === "ArrowRight") setLightbox((l) => l && { ...l, i: (l.i + 1) % l.list.length });
      if (e.key === "ArrowLeft")
        setLightbox((l) => l && { ...l, i: (l.i - 1 + l.list.length) % l.list.length });
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [lightbox]);

  const openLightbox = (list: string[], i: number) => setLightbox({ list, i });
  const currentPhotos = openCat !== null ? TATTOO_CATEGORIES[openCat].photos : [];
  return (
    <section id="work" className="py-24 md:py-32 px-6 md:px-12 relative">
      <header className="max-w-7xl mx-auto mb-12 ">
        <div className="flex items-center gap-3 mb-4">
          <span className="font-accent text-sm tracking-[0.4em] text-ink"></span>
          <span className="h-px w-12 bg-ink" />
          <span
            className="text-[10px] tracking-[0.4em] text-muted-foreground uppercase"
            style={{ fontFamily: "Courier New, monospace" }}
          >
            Portfolio
          </span>
        </div>
        <h2 className="font-display text-5xl md:text-7xl leading-[0.95]">
  The <span className="text-stroke">Gallery</span>
</h2>
      </header>

      {/* TABS */}
      {openCat === null && (
        <div className="max-w-7xl mx-auto mb-10 flex gap-10 border-b border-ink/20">
          {(["tattoo", "piercing"] as Tab[]).map((t) => (
            <button
              key={t}
              data-cursor-hover
              onClick={() => {setLightbox(null); setOpenCat(null); setTab(t); document.body.style.overflow = "";}}
              className={`relative pb-4 text-sm md:text-base tracking-[0.4em] uppercase transition-colors ${
                tab === t ? "text-ink" : "text-muted-foreground hover:text-foreground"
              }`}
              style={{ fontFamily: "Courier New, monospace" }}
            >
              {t}
              <span
                className={`absolute left-0 right-0 -bottom-px h-0.5 bg-ink transition-transform duration-500 origin-left ${
                  tab === t ? "scale-x-100" : "scale-x-0"
                }`}
                style={{ backgroundColor: "#c0392b" }}
              />
            </button>
          ))}
        </div>
      )}

      {/* TATTOO TAB */}
      {tab === "tattoo" && openCat === null && (
        
        <div key={tab} className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5 animate-in fade-in duration-500">
          {TATTOO_CATEGORIES.map((c, i) => (
            <button
              key={c.name}
              data-cursor-hover
              onClick={() => setOpenCat(i)}
              className="group relative aspect-4/5 overflow-hidden border border-ink/20 bg-card text-left"
    style={{ transitionDelay: `${i * 40}ms` }}
            >
              <img
                src={c.cover}
                alt={`${c.name} tattoo by TattooInkFixers Noida`}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                style={{ filter: "grayscale(0.3) brightness(0.7)" }}
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/30 to-transparent" />
<div
  className="absolute inset-0"
  style={{ background: "linear-gradient(to top, rgba(192,57,43,0.45), transparent 65%)" }}
/>
              {/* <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/30 to-transparent" />
              <div
                className="absolute inset-0 transition-opacity duration-500 opacity-0 group-hover:opacity-100"
                style={{
                  background: "linear-gradient(to top, rgba(192,57,43,0.55), transparent 70%)",
                }}
              /> */}
              <div
                className="absolute top-3 left-3 text-[10px] tracking-[0.3em] text-ink uppercase"
                style={{ fontFamily: "Courier New, monospace" }}
              >
                {String(i + 1).padStart(2, "0")}
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-4 z-10">
                <h3 className="font-display text-xs md:text-sm tracking-widest text-white leading-tight">
                  {c.name}
                </h3>
                <span className="block h-0.5 w-12 bg-ink mt-2" />
              </div>
            </button>
          ))}
        </div>
      )}

      {/* CATEGORY DETAIL */}
      {tab === "tattoo" && openCat !== null && (
        <div className="max-w-7xl mx-auto animate-in fade-in duration-500">
          <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
            <button
              data-cursor-hover
              onClick={() => setOpenCat(null)}
              className="text-ink hover:text-ink-bright text-xs tracking-[0.3em] uppercase flex items-center gap-2 transition-colors"
              style={{ fontFamily: "Courier New, monospace", color: "#c0392b" }}
            >
              ← Back to Categories
            </button>
            <span
              className="text-[10px] tracking-[0.3em] text-muted-foreground uppercase"
              style={{ fontFamily: "Courier New, monospace" }}
            >
              {TATTOO_CATEGORIES[openCat].photos.length} Pieces
            </span>
          </div>
          <h3 className="font-display italic text-4xl md:text-6xl mb-10">
            {TATTOO_CATEGORIES[openCat].name}
          </h3>
          <div className="columns-2 md:columns-3 lg:columns-4 gap-4 [column-fill:balance]">
            {currentPhotos.map((src, i) => (
              <button
                key={i}
                data-cursor-hover
                onClick={() => openLightbox(currentPhotos, i)}
                className={`group relative block w-full mb-4 overflow-hidden border border-ink/20 bg-card break-inside-avoid active:scale-95 transition-transform duration-150 ${
                  i % 3 === 0 ? "aspect-3/4" : i % 3 === 1 ? "aspect-square" : "aspect-4/5"
                }`}
              >
                <img
                  src={src}
                  alt={`${TATTOO_CATEGORIES[openCat].name} tattoo design - TattooInkFixers Sector 27 Noida`}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
            <div className="absolute inset-0 bg-linear-to-t from-ink/30 to-transparent" />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* PIERCING TAB */}
      {tab === "piercing" && (
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 animate-in fade-in duration-500">
          {PIERCING_PHOTOS.map((src, i) => (
            <button
              key={i}
              data-cursor-hover
              onClick={() => openLightbox(PIERCING_PHOTOS, i)}
              className="group relative aspect-4/5 overflow-hidden border border-ink/30 bg-card active:scale-95 transition-transform duration-150"
            >
              <img
                src={src}
                alt={`Piercing ${i + 1}`}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                style={{ filter: " grayscale(0.3) brightness(0.7)" }}
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/30 to-transparent" />
              <div
                className="absolute inset-0 transition-opacity duration-500 opacity-0 group-hover:opacity-100"
                style={{
                  background: "linear-gradient(to top, rgba(192,57,43,0.55) , transparent 70%)",
                }}
              />
            </button>
          ))}
        </div>
      )}

      {/* LIGHTBOX */}
      {lightbox && (
  <div
    className="fixed inset-0 z-100 bg-black/95 flex items-center justify-center animate-in fade-in duration-200"
    onClick={() => setLightbox(null)}
    onTouchStart={(e) => { (e.currentTarget as any)._tx = e.touches[0].clientX; }}
    onTouchEnd={(e) => {
      const diff = (e.currentTarget as any)._tx - e.changedTouches[0].clientX;
      if (diff > 50) setLightbox((l) => l && { ...l, i: (l.i + 1) % l.list.length });
      if (diff < -50) setLightbox((l) => l && { ...l, i: (l.i - 1 + l.list.length) % l.list.length });
    }}
  >
          <button
            onClick={(e) => {
              e.stopPropagation();
              setLightbox(null);
            }}
            className="absolute top-5 right-5 text-white/80 hover:text-ink text-2xl w-10 h-10 flex items-center justify-center border border-white/20 hover:border-ink transition-colors"
            aria-label="Close"
            style={{ color: "#fff" }}
          >
            ×
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setLightbox((l) => l && { ...l, i: (l.i - 1 + l.list.length) % l.list.length });
            }}
            className="absolute left-4 md:left-8 text-white/70 hover:text-ink text-4xl w-12 h-12 flex items-center justify-center"
            aria-label="Previous"
          >
            ‹
          </button>
          <img
            src={lightbox.list[lightbox.i]}
            alt=""
            onClick={(e) => e.stopPropagation()}
            className="max-w-[90vw] max-h-[85vh] object-contain"
          />
          <button
            onClick={(e) => {
              e.stopPropagation();
              setLightbox((l) => l && { ...l, i: (l.i + 1) % l.list.length });
            }}
            className="absolute right-4 md:right-8 text-white/70 hover:text-ink text-4xl w-12 h-12 flex items-center justify-center"
            aria-label="Next"
          >
            ›
          </button>
          <div
            className="absolute bottom-5 left-1/2 -translate-x-1/2 text-[10px] tracking-[0.3em] uppercase text-white/60"
            style={{ fontFamily: "Courier New, monospace" }}
          >
            {lightbox.i + 1} / {lightbox.list.length}
          </div>
        </div>
      )}
    </section>
  );
}




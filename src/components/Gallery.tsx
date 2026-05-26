import { useEffect, useState } from "react";
// BLACK & GREY REALISM
import bgr1 from "../assets/Black&Gray-Reasim/black-grey-realism-tattoo-noida-1.jpg";
import bgr2 from "../assets/Black&Gray-Reasim/black-grey-realism-tattoo-noida-2.jpg";
import bgr3 from "../assets/Black&Gray-Reasim/black-grey-realism-tattoo-noida-3.jpg";
import bgr4 from "../assets/Black&Gray-Reasim/black-grey-realism-tattoo-noida-4.jpg";
import bgr5 from "../assets/Black&Gray-Reasim/black-grey-realism-tattoo-noida-5.jpg";
import bgr6 from "../assets/Black&Gray-Reasim/black-grey-realism-tattoo-noida-6.jpg";
import bgr7 from "../assets/Black&Gray-Reasim/black-grey-realism-tattoo-noida-7.jpg";
import bgr8 from "../assets/Black&Gray-Reasim/black-grey-realism-tattoo-noida-8.jpg";

// BLACK & GREY SMALL
import bgs1 from "../assets/Black&gray-small/black-grey-small-tattoo-noida-1.png";
import bgs2 from "../assets/Black&gray-small/black-grey-small-tattoo-noida-2.png";
import bgs3 from "../assets/Black&gray-small/black-grey-small-tattoo-noida-3.png";
import bgs4 from "../assets/Black&gray-small/black-grey-small-tattoo-noida-4.png";
import bgs5 from "../assets/Black&gray-small/black-grey-small-tattoo-noida-5.png";

// COLOUR
import col1 from "../assets/Colour/colour-tattoo-noida-1.jpg";
import col2 from "../assets/Colour/colour-tattoo-noida-2.jpg";
import col3 from "../assets/Colour/colour-tattoo-noida-3.jpg";
import col4 from "../assets/Colour/colour-tattoo-noida-4.jpg";
import col5 from "../assets/Colour/colour-tattoo-noida-5.jpg";
import col6 from "../assets/Colour/colour-tattoo-noida-6.jpg";
import col7 from "../assets/Colour/colour-tattoo-noida-7.jpg";
import col8 from "../assets/Colour/colour-tattoo-noida-8.jpg";

// FINELINE + MANDALA
import fin1 from "../assets/Fineline+mandala/fineline-mandala-tattoo-noida-1.jpg";
import fin2 from "../assets/Fineline+mandala/fineline-mandala-tattoo-noida-2.jpg";
import fin3 from "../assets/Fineline+mandala/fineline-mandala-tattoo-noida-3.jpg";
import fin4 from "../assets/Fineline+mandala/fineline-mandala-tattoo-noida-4.jpg";
import fin5 from "../assets/Fineline+mandala/fineline-mandala-tattoo-noida-5.jpg";
import fin6 from "../assets/Fineline+mandala/fineline-mandala-tattoo-noida-6.jpg";
import fin7 from "../assets/Fineline+mandala/fineline-mandala-tattoo-noida-7.jpg";
import fin8 from "../assets/Fineline+mandala/fineline-mandala-tattoo-noida-8.png";

// FLORAL TATTOO
import flo1 from "../assets/Floral-tattoo/floral-tattoo-noida-1.jpg";
import flo2 from "../assets/Floral-tattoo/floral-tattoo-noida-2.jpg";
import flo3 from "../assets/Floral-tattoo/floral-tattoo-noida-3.jpg";
import flo4 from "../assets/Floral-tattoo/floral-tattoo-noida-4.jpg";
import flo5 from "../assets/Floral-tattoo/floral-tattoo-noida-5.jpg";
import flo6 from "../assets/Floral-tattoo/floral-tattoo-noida-6.jpg";
import flo7 from "../assets/Floral-tattoo/floral-tattoo-noida-7.png";
import flo8 from "../assets/Floral-tattoo/floral-tattoo-noida-8.png";

// HAND TATTOO
import han1 from "../assets/hand-tattoo/hand-tattoo-noida-1.jpg";
import han2 from "../assets/hand-tattoo/hand-tattoo-noida-2.png";
import han3 from "../assets/hand-tattoo/hand-tattoo-noida-3.png";
import han4 from "../assets/hand-tattoo/hand-tattoo-noida-4.png";

// FLASH TATTOO
import fla1 from "../assets/Flash-tattoo/flash-tattoo-noida-1.jpg";
import fla2 from "../assets/Flash-tattoo/flash-tattoo-noida-2.jpg";
import fla3 from "../assets/Flash-tattoo/flash-tattoo-noida-3.jpg";
import fla4 from "../assets/Flash-tattoo/flash-tattoo-noida-4.jpg";
import fla5 from "../assets/Flash-tattoo/flash-tattoo-noida-5.jpg";
import fla6 from "../assets/Flash-tattoo/flash-tattoo-noida-6.jpg";
import fla7 from "../assets/Flash-tattoo/flash-tattoo-noida-7.jpg";
import fla8 from "../assets/Flash-tattoo/flash-tattoo-noida-8.jpg";

// HINDI CALLIGRAPHY
import hin1 from "../assets/hinid-callighphy/hindi-calligraphy-tattoo-noida-1.jpg";
import hin2 from "../assets/hinid-callighphy/hindi-calligraphy-tattoo-noida-2.jpg";
import hin3 from "../assets/hinid-callighphy/hindi-calligraphy-tattoo-noida-3.jpg";
import hin4 from "../assets/hinid-callighphy/hindi-calligraphy-tattoo-noida-4.jpg";
import hin5 from "../assets/hinid-callighphy/hindi-calligraphy-tattoo-noida-5.jpg";
import hin6 from "../assets/hinid-callighphy/hindi-calligraphy-tattoo-noida-6.jpg";
import hin7 from "../assets/hinid-callighphy/hindi-calligraphy-tattoo-noida-7.png";
import hin8 from "../assets/hinid-callighphy/hindi-calligraphy-tattoo-noida-8.png";

// MATCHING
import mat1 from "../assets/matching/matching-tattoo-noida-1.jpg";
import mat2 from "../assets/matching/matching-tattoo-noida-2.jpg";
import mat3 from "../assets/matching/matching-tattoo-noida-3.jpg";
import mat4 from "../assets/matching/matching-tattoo-noida-4.jpg";
import mat5 from "../assets/matching/matching-tattoo-noida-5.jpg";
import mat6 from "../assets/matching/matching-tattoo-noida-6.jpg";
import mat7 from "../assets/matching/matching-tattoo-noida-7.jpg";
import mat8 from "../assets/matching/matching-tattoo-noida-8.jpg";

// MINIMAL
import min1 from "../assets/minimal/minimal-tattoo-noida-1.jpg";
import min2 from "../assets/minimal/minimal-tattoo-noida-2.jpg";
import min3 from "../assets/minimal/minimal-tattoo-noida-3.jpg";
import min4 from "../assets/minimal/minimal-tattoo-noida-4.png";

// SCRIPTED TATTOO
import scr1 from "../assets/scripted-tattoo/scripted-tattoo-noida-1.jpg";
import scr2 from "../assets/scripted-tattoo/scripted-tattoo-noida-2.jpg";
import scr3 from "../assets/scripted-tattoo/scripted-tattoo-noida-3.jpg";
import scr4 from "../assets/scripted-tattoo/scripted-tattoo-noida-4.jpg";
import scr5 from "../assets/scripted-tattoo/scripted-tattoo-noida-5.jpg";
import scr6 from "../assets/scripted-tattoo/scripted-tattoo-noida-6.jpg";
import scr7 from "../assets/scripted-tattoo/scripted-tattoo-noida-7.jpg";
import scr8 from "../assets/scripted-tattoo/scripted-tattoo-noida-8.jpg";

// TRIBAL + ARMBAND
import tri1 from "../assets/tribal+armband/tribal-armband-tattoo-noida-1.jpg";
import tri2 from "../assets/tribal+armband/tribal-armband-tattoo-noida-2.jpg";
import tri3 from "../assets/tribal+armband/tribal-armband-tattoo-noida-3.jpg";
import tri4 from "../assets/tribal+armband/tribal-armband-tattoo-noida-4.jpg";
import tri5 from "../assets/tribal+armband/tribal-armband-tattoo-noida-5.jpg";
import tri6 from "../assets/tribal+armband/tribal-armband-tattoo-noida-6.png";
import tri7 from "../assets/tribal+armband/tribal-armband-tattoo-noida-7.png";
import tri8 from "../assets/tribal+armband/tribal-armband-tattoo-noida-8.jpg";

// PIERCING
import piercing1 from "../assets/piercing-noida-1.png";
import piercing2 from "../assets/piercing-noida-2.png";
import piercing3 from "../assets/piercing-noida-3.png";
import piercing4 from "../assets/piercing-noida-4.png";
import piercing5 from "../assets/piercing-noida-5.png";
import piercing6 from "../assets/piercing-noida-6.png";
import piercing7 from "../assets/piercing-noida-7.png";
import piercing8 from "../assets/piercing-noida-8.png";
// // import tigerImg from "@/assets/tattoo-tiger.png";
// // import lionImg from "@/assets/tattoo-lion.png";
// // import treeImg from "@/assets/tattoo-tree.png";
// // import galaxyImg from "@/assets/tattoo-galaxy.png";
// // import trishulImg from "@/assets/tattoo-trishul.png";
// import piercing1 from "../assets/piercing-1.png";
// import piercing2 from "../assets/piercing-2.png";
// import piercing3 from "../assets/piercing-3.png";
// import piercing4 from "../assets/piercing-4.png";
// import piercing5 from "../assets/piercing-5.png";
// import piercing6 from "../assets/piercing-6.png";
// import piercing7 from "../assets/piercing-7.png";
// import piercing8 from "../assets/piercing-8.png";


// // BLACK & GREY REALISM
// import bgr1 from "../assets/Black&Gray-Reasim/ChatGPT Image Feb 3, 2026, 08_40_56 PM copy.jpg";
// import bgr2 from "../assets/Black&Gray-Reasim/ChatGPT Image Feb 15, 2026, 07_14_06 PM copy.jpg";
// import bgr3 from "../assets/Black&Gray-Reasim/ChatGPT Image Feb 15, 2026, 07_15_42 PM copy.jpg";
// import bgr4 from "../assets/Black&Gray-Reasim/ChatGPT Image Feb 16, 2026, 05_53_51 PM copy.jpg";
// import bgr5 from "../assets/Black&Gray-Reasim/ChatGPT Image Feb 16, 2026, 06_12_29 PM copy.jpg";
// import bgr6 from "../assets/Black&Gray-Reasim/ChatGPT Image Feb 18, 2026, 06_06_38 PM copy.jpg";
// import bgr7 from "../assets/Black&Gray-Reasim/ChatGPT Image Feb 18, 2026, 06_20_23 PM copy.jpg";
// import bgr8 from "../assets/Black&Gray-Reasim/ChatGPT Image Feb 15, 2026, 07_44_17 PM copy.jpg";

// // BLACK & GREY SMALL
// import bgs1 from "../assets/Black&gray-small/ChatGPT Image May 22, 2026, 10_04_33 PM.png";
// import bgs2 from "../assets/Black&gray-small/ChatGPT Image May 22, 2026, 10_34_41 PM.png";
// import bgs3 from "../assets/Black&gray-small/ChatGPT Image May 23, 2026, 12_37_41 AM.png";
// import bgs4 from "../assets/Black&gray-small/ChatGPT Image May 23, 2026, 12_44_55 AM.png";
// import bgs5 from "../assets/Black&gray-small/ChatGPT Image May 23, 2026, 12_47_30 AM.png";

// // COLOUR
// import col1 from "../assets/Colour/17F82176-DFE4-4456-A30C-8C70D8C1D869 copy.jpg";
// import col2 from "../assets/Colour/ChatGPT Image Feb 3, 2026, 08_43_03 PM copy.jpg";
// import col3 from "../assets/Colour/ChatGPT Image Feb 15, 2026, 06_07_41 PM copy.jpg";
// import col4 from "../assets/Colour/ChatGPT Image Feb 15, 2026, 06_09_56 PM copy.jpg";
// import col5 from "../assets/Colour/ChatGPT Image Feb 15, 2026, 07_12_24 PM copy.jpg";
// import col6 from "../assets/Colour/ChatGPT Image Feb 15, 2026, 07_17_34 PM copy.jpg";
// import col7 from "../assets/Colour/ChatGPT Image Feb 17, 2026, 07_15_10 PM copy.jpg";
// import col8 from "../assets/Colour/ChatGPT Image Feb 18, 2026, 06_23_02 PM copy.jpg";

// // FINELINE + MANDALA
// import fin1 from "../assets/Fineline+mandala/7A514255-6560-4FB2-8E37-F7E27A1F9D3A copy.jpg";
// import fin2 from "../assets/Fineline+mandala/ChatGPT Image Feb 3, 2026, 06_30_33 PM copy.jpg";
// import fin3 from "../assets/Fineline+mandala/ChatGPT Image Feb 3, 2026, 07_55_44 PM copy.jpg";
// import fin4 from "../assets/Fineline+mandala/ChatGPT Image Feb 3, 2026, 08_18_33 PM copy.jpg";
// import fin5 from "../assets/Fineline+mandala/ChatGPT Image Feb 3, 2026, 09_05_43 PM copy.jpg";
// import fin6 from "../assets/Fineline+mandala/ChatGPT Image Feb 5, 2026, 01_37_39 PM copy.jpg";
// import fin7 from "../assets/Fineline+mandala/ChatGPT Image Feb 18, 2026, 06_38_44 PM copy.jpg";
// import fin8 from "../assets/Fineline+mandala/ChatGPT Image May 22, 2026, 08_41_37 PM.png";

// // FLORAL TATTOO
// import flo1 from "../assets/Floral-tattoo/ChatGPT Image Feb 15, 2026, 08_03_02 PM copy.jpg";
// import flo2 from "../assets/Floral-tattoo/ChatGPT Image Feb 17, 2026, 07_04_42 PM copy.jpg";
// import flo3 from "../assets/Floral-tattoo/ChatGPT Image Feb 17, 2026, 07_21_52 PM copy.jpg";
// import flo4 from "../assets/Floral-tattoo/ChatGPT Image Feb 18, 2026, 06_30_01 PM copy.jpg";
// import flo5 from "../assets/Floral-tattoo/ChatGPT Image Feb 18, 2026, 06_55_33 PM copy.jpg";
// import flo6 from "../assets/Floral-tattoo/ChatGPT Image Feb 18, 2026, 07_17_00 PM copy.jpg";
// import flo7 from "../assets/Floral-tattoo/ChatGPT Image May 22, 2026, 08_07_00 PM.png";
// import flo8 from "../assets/Floral-tattoo/ChatGPT Image May 22, 2026, 08_53_00 PM.png";

// // HAND TATTOO
// import han1 from "../assets/hand-tattoo/ChatGPT Image Feb 15, 2026, 07_41_09 PM copy.jpg";
// import han2 from "../assets/hand-tattoo/ChatGPT Image May 22, 2026, 10_58_08 PM.png";
// import han3 from "../assets/hand-tattoo/ChatGPT Image May 22, 2026, 11_05_55 PM.png";
// import han4 from "../assets/hand-tattoo/ChatGPT Image May 23, 2026, 12_09_24 AM.png";

// // FLASH TATTOO
// import fla1 from "../assets/Flash-tattoo/ChatGPT Image Feb 3, 2026, 07_53_16 PM copy.jpg";
// import fla2 from "../assets/Flash-tattoo/ChatGPT Image Feb 3, 2026, 08_16_50 PM copy.jpg";
// import fla3 from "../assets/Flash-tattoo/ChatGPT Image Feb 3, 2026, 08_26_17 PM copy.jpg";
// import fla4 from "../assets/Flash-tattoo/ChatGPT Image Feb 3, 2026, 08_55_45 PM copy.jpg";
// import fla5 from "../assets/Flash-tattoo/ChatGPT Image Feb 3, 2026, 09_05_09 PM copy.jpg";
// import fla6 from "../assets/Flash-tattoo/ChatGPT Image Feb 15, 2026, 07_09_27 PM copy.jpg";
// import fla7 from "../assets/Flash-tattoo/ChatGPT Image Feb 15, 2026, 07_36_21 PM copy.jpg";
// import fla8 from "../assets/Flash-tattoo/ChatGPT Image Feb 15, 2026, 07_52_34 PM copy.jpg";

// // HINDI CALLIGRAPHY
// import hin1 from "../assets/hinid-callighphy/ChatGPT Image Feb 3, 2026, 06_43_06 PM copy.jpg";
// import hin2 from "../assets/hinid-callighphy/ChatGPT Image Feb 15, 2026, 07_22_07 PM copy.jpg";
// import hin3 from "../assets/hinid-callighphy/ChatGPT Image Feb 15, 2026, 07_46_11 PM copy.jpg";
// import hin4 from "../assets/hinid-callighphy/ChatGPT Image Feb 15, 2026, 07_49_37 PM copy.jpg";
// import hin5 from "../assets/hinid-callighphy/ChatGPT Image Feb 16, 2026, 06_15_21 PM copy.jpg";
// import hin6 from "../assets/hinid-callighphy/ChatGPT Image Feb 17, 2026, 06_56_35 PM copy.jpg";
// import hin7 from "../assets/hinid-callighphy/ChatGPT Image May 22, 2026, 08_05_56 PM.png";
// import hin8 from "../assets/hinid-callighphy/ChatGPT Image May 22, 2026, 08_17_37 PM.png";

// // MATCHING
// import mat1 from "../assets/matching/ChatGPT Image Feb 3, 2026, 06_25_21 PM copy.jpg";
// import mat2 from "../assets/matching/ChatGPT Image Feb 7, 2026, 06_19_49 PM copy.jpg";
// import mat3 from "../assets/matching/ChatGPT Image Feb 7, 2026, 06_23_36 PM copy.jpg";
// import mat4 from "../assets/matching/ChatGPT Image Feb 7, 2026, 06_25_31 PM copy.jpg";
// import mat5 from "../assets/matching/ChatGPT Image Feb 7, 2026, 06_27_05 PM copy.jpg";
// import mat6 from "../assets/matching/ChatGPT Image Feb 7, 2026, 06_41_55 PM copy.jpg";
// import mat7 from "../assets/matching/ChatGPT Image Feb 7, 2026, 06_42_38 PM copy.jpg";
// import mat8 from "../assets/matching/ChatGPT Image Feb 7, 2026, 06_45_42 PM copy.jpg";

// // MINIMAL
// import min1 from "../assets/minimal/ChatGPT Image Feb 3, 2026, 06_23_07 PM copy.jpg";
// import min2 from "../assets/minimal/ChatGPT Image Feb 3, 2026, 08_32_25 PM copy.jpg";
// import min3 from "../assets/minimal/ChatGPT Image Feb 15, 2026, 07_37_50 PM copy.jpg";
// import min4 from "../assets/minimal/ChatGPT Image May 23, 2026, 12_59_11 AM.png";

// // SCRIPTED TATTOO
// import scr1 from "../assets/scripted-tattoo/ChatGPT Image Feb 3, 2026, 08_30_43 PM copy.jpg";
// import scr2 from "../assets/scripted-tattoo/ChatGPT Image Feb 3, 2026, 08_53_32 PM copy.jpg";
// import scr3 from "../assets/scripted-tattoo/ChatGPT Image Feb 3, 2026, 09_44_35 PM copy.jpg";
// import scr4 from "../assets/scripted-tattoo/ChatGPT Image Feb 15, 2026, 07_39_38 PM copy.jpg";
// import scr5 from "../assets/scripted-tattoo/ChatGPT Image Feb 15, 2026, 07_55_23 PM copy.jpg";
// import scr6 from "../assets/scripted-tattoo/ChatGPT Image Feb 15, 2026, 07_59_21 PM copy.jpg";
// import scr7 from "../assets/scripted-tattoo/ChatGPT Image Feb 17, 2026, 06_57_59 PM copy.jpg";
// import scr8 from "../assets/scripted-tattoo/ChatGPT Image Feb 18, 2026, 06_40_27 PM copy.jpg";

// // TRIBAL + ARMBAND
// import tri1 from "../assets/tribal+armband/ChatGPT Image Feb 3, 2026, 05_43_04 PM copy.jpg";
// import tri2 from "../assets/tribal+armband/ChatGPT Image Feb 3, 2026, 06_01_55 PM copy.jpg";
// import tri3 from "../assets/tribal+armband/ChatGPT Image Feb 3, 2026, 06_37_43 PM copy.jpg";
// import tri4 from "../assets/tribal+armband/ChatGPT Image Feb 3, 2026, 06_47_01 PM copy.jpg";
// import tri5 from "../assets/tribal+armband/ChatGPT Image Feb 3, 2026, 08_34_30 PM copy.jpg";
// import tri6 from "../assets/tribal+armband/ChatGPT Image May 22, 2026, 10_48_29 PM.png";
// import tri7 from "../assets/tribal+armband/ChatGPT Image May 23, 2026, 12_57_28 AM.png";
// import tri8 from "../assets/tribal+armband/DSC01005 copy 2.jpg";

// const POOL = [tigerImg, lionImg, treeImg, galaxyImg, trishulImg];
// const buildSet = (seed: number, n = 10) =>
//   Array.from({ length: n }, (_, i) => POOL[(seed + i) % POOL.length]);

// const TATTOO_CATEGORIES = [
//   "Black & Grey Realism",
//   "Black & Grey Small",
//   "Colour",
//   "Fineline + Mandala",
//   "Flash Tattoo",
//   "Floral Tattoo",
//   "Hand Tattoos",
//   "Hindi Calligraphy",
//   "Matching",
//   "Minimal",
//   "Portraits",
//   "Scripted Tattoos",
//   "Travelling Tattoos",
//   "Tribal + Armband",
// ].map((name, i) => ({ name, cover: POOL[i % POOL.length], photos: buildSet(i) }));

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
    <section id="gallery" className="py-24 md:py-32 px-6 md:px-12 relative">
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



// import { useEffect, useState } from "react";
// import tigerImg from "@/assets/tattoo-tiger.png";
// import lionImg from "@/assets/tattoo-lion.png";
// import treeImg from "@/assets/tattoo-tree.png";
// import galaxyImg from "@/assets/tattoo-galaxy.png";
// import trishulImg from "@/assets/tattoo-trishul.png";

// const POOL = [tigerImg, lionImg, treeImg, galaxyImg, trishulImg];
// const buildSet = (seed: number, n = 10) =>
//   Array.from({ length: n }, (_, i) => POOL[(seed + i) % POOL.length]);

// const TATTOO_CATEGORIES = [
//   "Black & Grey Realism",
//   "Black & Grey Small",
//   "Colour",
//   "Fineline + Mandala",
//   "Flash Tattoo",
//   "Floral Tattoo",
//   "Hand Tattoos",
//   "Hindi Calligraphy",
//   "Matching",
//   "Minimal",
//   "Portraits",
//   "Scripted Tattoos",
//   "Travelling Tattoos",
//   "Tribal + Armband",
// ].map((name, i) => ({ name, cover: POOL[i % POOL.length], photos: buildSet(i) }));

// const PIERCING_PHOTOS = buildSet(2, 10);

// type Tab = "tattoo" | "piercing";

// export function Gallery() {
//   const [tab, setTab] = useState<Tab>("tattoo");
//   const [openCat, setOpenCat] = useState<number | null>(null);
//   const [lightbox, setLightbox] = useState<{ list: string[]; i: number } | null>(null);

//   // keyboard navigation for lightbox
//   useEffect(() => {
//     if (!lightbox) return;
//     const onKey = (e: KeyboardEvent) => {
//       if (e.key === "Escape") setLightbox(null);
//       if (e.key === "ArrowRight") setLightbox((l) => l && { ...l, i: (l.i + 1) % l.list.length });
//       if (e.key === "ArrowLeft") setLightbox((l) => l && { ...l, i: (l.i - 1 + l.list.length) % l.list.length });
//     };
//     window.addEventListener("keydown", onKey);
//     document.body.style.overflow = "hidden";
//     return () => {
//       window.removeEventListener("keydown", onKey);
//       document.body.style.overflow = "";
//     };
//   }, [lightbox]);

//   const openLightbox = (list: string[], i: number) => setLightbox({ list, i });

//   return (
//     <section id="gallery" className="py-24 md:py-32 px-6 md:px-12 relative">
//       <header className="max-w-7xl mx-auto mb-12 reveal">
//         <div className="flex items-center gap-3 mb-4">
//           <span className="font-accent text-sm tracking-[0.4em] text-ink">N°04</span>
//           <span className="h-px w-12 bg-ink" />
//           <span className="text-[10px] tracking-[0.4em] text-muted-foreground uppercase" style={{ fontFamily: "Courier New, monospace" }}>
//             Portfolio
//           </span>
//         </div>
//         <h2 className="font-display italic text-5xl md:text-7xl leading-[0.95]" style={{ fontFamily: "Georgia, serif" }}>
//           The Gallery
//         </h2>
//       </header>

//       {/* TABS */}
//       {openCat === null && (
//         <div className="max-w-7xl mx-auto mb-10 flex gap-10 border-b border-ink/20">
//           {(["tattoo", "piercing"] as Tab[]).map((t) => (
//             <button
//               key={t}
//               data-cursor-hover
//               onClick={() => setTab(t)}
//               className={`relative pb-4 text-sm md:text-base tracking-[0.4em] uppercase transition-colors ${
//                 tab === t ? "text-ink" : "text-muted-foreground hover:text-foreground"
//               }`}
//               style={{ fontFamily: "Courier New, monospace" }}
//             >
//               {t}
//               <span
//                 className={`absolute left-0 right-0 -bottom-px h-[2px] bg-ink transition-transform duration-500 origin-left ${
//                   tab === t ? "scale-x-100" : "scale-x-0"
//                 }`}
//                 style={{ backgroundColor: "#c0392b" }}
//               />
//             </button>
//           ))}
//         </div>
//       )}

//       {/* TATTOO TAB */}
//       {tab === "tattoo" && openCat === null && (
//         <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5 animate-in fade-in duration-500">
//           {TATTOO_CATEGORIES.map((c, i) => (
//             <button
//               key={c.name}
//               data-cursor-hover
//               onClick={() => setOpenCat(i)}
//               className="group relative aspect-[4/5] overflow-hidden border border-ink/20 bg-card text-left reveal"
//               style={{ transitionDelay: `${i * 40}ms` }}
//             >
//               <img
//                 src={c.cover}
//                 alt={c.name}
//                 loading="lazy"
//                 className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
//                 style={{ filter: "grayscale(0.3) brightness(0.7)" }}
//               />
//               <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
//               <div
//                 className="absolute inset-0 transition-opacity duration-500 opacity-0 group-hover:opacity-100"
//                 style={{ background: "linear-gradient(to top, rgba(192,57,43,0.55), transparent 70%)" }}
//               />
//               <div className="absolute top-3 left-3 text-[10px] tracking-[0.3em] text-ink uppercase" style={{ fontFamily: "Courier New, monospace" }}>
//                 {String(i + 1).padStart(2, "0")}
//               </div>
//               <div className="absolute bottom-0 left-0 right-0 p-4 z-10">
//                 <h3 className="text-white text-sm md:text-base font-medium leading-tight" style={{ fontFamily: "Georgia, serif" }}>
//                   {c.name}
//                 </h3>
//                 <span className="block h-px w-8 bg-ink mt-2 transition-all duration-500 group-hover:w-16" />
//               </div>
//             </button>
//           ))}
//         </div>
//       )}

//       {/* CATEGORY DETAIL */}
//       {tab === "tattoo" && openCat !== null && (
//         <div className="max-w-7xl mx-auto animate-in fade-in duration-500">
//           <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
//             <button
//               data-cursor-hover
//               onClick={() => setOpenCat(null)}
//               className="text-ink hover:text-ink-bright text-xs tracking-[0.3em] uppercase flex items-center gap-2 transition-colors"
//               style={{ fontFamily: "Courier New, monospace", color: "#c0392b" }}
//             >
//               ← Back to Categories
//             </button>
//             <span className="text-[10px] tracking-[0.3em] text-muted-foreground uppercase" style={{ fontFamily: "Courier New, monospace" }}>
//               {TATTOO_CATEGORIES[openCat].photos.length} Pieces
//             </span>
//           </div>
//           <h3 className="font-display italic text-4xl md:text-6xl mb-10" style={{ fontFamily: "Georgia, serif" }}>
//             {TATTOO_CATEGORIES[openCat].name}
//           </h3>
//           <div className="columns-2 md:columns-3 lg:columns-4 gap-4 [column-fill:_balance]">
//             {TATTOO_CATEGORIES[openCat].photos.map((src, i) => (
//               <button
//                 key={i}
//                 data-cursor-hover
//                 onClick={() => openLightbox(TATTOO_CATEGORIES[openCat].photos, i)}
//                 className={`group relative block w-full mb-4 overflow-hidden border border-ink/15 bg-card break-inside-avoid ${
//                   i % 3 === 0 ? "aspect-[3/4]" : i % 3 === 1 ? "aspect-square" : "aspect-[4/5]"
//                 }`}
//               >
//                 <img
//                   src={src}
//                   alt={`${TATTOO_CATEGORIES[openCat].name} ${i + 1}`}
//                   loading="lazy"
//                   className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
//                 />
//                 <div
//                   className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
//                   style={{ background: "rgba(192,57,43,0.25)" }}
//                 />
//               </button>
//             ))}
//           </div>
//         </div>
//       )}

//       {/* PIERCING TAB */}
//       {tab === "piercing" && (
//         <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 animate-in fade-in duration-500">
//           {PIERCING_PHOTOS.map((src, i) => (
//             <button
//               key={i}
//               data-cursor-hover
//               onClick={() => openLightbox(PIERCING_PHOTOS, i)}
//               className="group relative aspect-square overflow-hidden border border-ink/15 bg-card"
//             >
//               <img
//                 src={src}
//                 alt={`Piercing ${i + 1}`}
//                 loading="lazy"
//                 className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
//                 style={{ filter: "brightness(0.85)" }}
//               />
//               <div
//                 className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
//                 style={{ background: "rgba(192,57,43,0.3)" }}
//               />
//             </button>
//           ))}
//         </div>
//       )}

//       {/* LIGHTBOX */}
//       {lightbox && (
//         <div
//           className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center animate-in fade-in duration-200"
//           onClick={() => setLightbox(null)}
//         >
//           <button
//             onClick={(e) => {
//               e.stopPropagation();
//               setLightbox(null);
//             }}
//             className="absolute top-5 right-5 text-white/80 hover:text-ink text-2xl w-10 h-10 flex items-center justify-center border border-white/20 hover:border-ink transition-colors"
//             aria-label="Close"
//             style={{ color: "#fff" }}
//           >
//             ×
//           </button>
//           <button
//             onClick={(e) => {
//               e.stopPropagation();
//               setLightbox((l) => l && { ...l, i: (l.i - 1 + l.list.length) % l.list.length });
//             }}
//             className="absolute left-4 md:left-8 text-white/70 hover:text-ink text-4xl w-12 h-12 flex items-center justify-center"
//             aria-label="Previous"
//           >
//             ‹
//           </button>
//           <img
//             src={lightbox.list[lightbox.i]}
//             alt=""
//             onClick={(e) => e.stopPropagation()}
//             className="max-w-[90vw] max-h-[85vh] object-contain"
//           />
//           <button
//             onClick={(e) => {
//               e.stopPropagation();
//               setLightbox((l) => l && { ...l, i: (l.i + 1) % l.list.length });
//             }}
//             className="absolute right-4 md:right-8 text-white/70 hover:text-ink text-4xl w-12 h-12 flex items-center justify-center"
//             aria-label="Next"
//           >
//             ›
//           </button>
//           <div
//             className="absolute bottom-5 left-1/2 -translate-x-1/2 text-[10px] tracking-[0.3em] uppercase text-white/60"
//             style={{ fontFamily: "Courier New, monospace" }}
//           >
//             {lightbox.i + 1} / {lightbox.list.length}
//           </div>
//         </div>
//       )}
//     </section>
//   );
// }

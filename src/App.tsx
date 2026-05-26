import { useEffect, useState } from "react";
import { CursorFollower } from "./components/CursorFollower";
import { AutoplayReel } from "./components/AutoplayReel";
import { Gallery } from "./components/Gallery";
import { Testimonials } from "./components/Testimonials";
import Artists from "./components/Artists";
import heroImg from "./assets/hero-image.jpg";
import tigerImg from "./assets/tattoo-tiger.png";
 import piercing1 from "./assets/piercing-noida-1.png";
// import lionImg from "./assets/tattoo-lion.png";
// import treeImg from "./assets/tattoo-tree.png";
// import galaxyImg from "./assets/tattoo-galaxy.png";
// import trishulImg from "./assets/tattoo-trishul.png";
import logoCat from "./assets/logo-cat.png";
import studio1 from "./assets/studio-1.png";
import studio2 from "./assets/studio-2.png";
import studio3 from "./assets/studio-3.png";
import studio4 from "./assets/studio-4.png";



const STUDIO_PHOTOS = [studio1, studio2, studio3, studio4];

const MARQUEE_ITEMS = [
  "Fix. Create. Transform.",
  "1000+ Clients",
  "Custom Tattoos",
  "Fine Line Work",
  "Portrait Realism",
  "Piercing",
  "Tattoo Training",
  "Sector 27 Noida",
];

// type Tile = { src: string; style: string; title: string; year: string; area: string; featured?: boolean };
// const PORTFOLIO: Tile[] = [
//   { src: tigerImg,   style: "Black & Grey · Realism", title: "Roaring Tiger",   year: "'25", area: "md:col-start-1 md:col-end-8  md:row-start-1 md:row-end-7",  featured: true },
//   { src: lionImg,    style: "Geometric",              title: "Lion of Light",   year: "'25", area: "md:col-start-9 md:col-end-13 md:row-start-2 md:row-end-9" },
//   { src: trishulImg, style: "Mythological",           title: "Maa Trishul",     year: "'24", area: "md:col-start-1 md:col-end-4  md:row-start-7 md:row-end-11" },
//   { src: galaxyImg,  style: "Watercolor",             title: "Cosmic Trishul",  year: "'24", area: "md:col-start-4 md:col-end-7  md:row-start-7 md:row-end-11" },
//   { src: treeImg,    style: "Abstract · Music",       title: "Tree of Sound",   year: "'25", area: "md:col-start-7 md:col-end-13 md:row-start-9 md:row-end-11" },
// ];

const SERVICES = [
  { n: "01", name: "Custom Tattoo",    subtitle: "Fine Line · Realism · Portrait", img: tigerImg },
  { n: "02", name: "Piercing",         subtitle: "Safe · Sterile · Stylish",       img: piercing1 },
  { n: "03", name: "Tattoo Training",  subtitle: "Learn · Practice · Master",      img: studio1 },
];

const REELS = ["/videos/reel1.mp4", "/videos/reel2.mp4", "/videos/reel3.mp4"];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
const [activeSection, setActiveSection] = useState("hero");

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TattooParlor",
        "@id": "https://www.tattooinkfixers.com/#business",
        "name": "TattooInkFixers",
        "alternateName": "Tattoo Ink Fixers",
        "url": "https://www.tattooinkfixers.com",
        "logo": "https://www.tattooinkfixers.com/logo.png",
        "image": "https://www.tattooinkfixers.com/og-image.jpg",
        "description": "Top-rated tattoo studio in Sector 27, Noida offering custom tattoos, black & grey realism, fine line, cover-ups, and piercing services since 2015.",
        "foundingDate": "2015",
        "priceRange": "₹₹",
        "telephone": "+919354714279",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Sector 27",
          "addressLocality": "Noida",
          "addressRegion": "Uttar Pradesh",
          "postalCode": "201301",
          "addressCountry": "IN"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": 28.570319,
          "longitude": 77.326768
        },
        "openingHoursSpecification": {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],
          "opens": "11:00",
          "closes": "22:00"
        },
        "sameAs": [
          "https://instagram.com/tattooinkfixersofficial/",
          "https://www.facebook.com/share/1EDaz7X9Ux/"
        ],
        "hasMap": "https://goo.gl/maps/8ZEWEg3t9MD6tezv8",
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": "4.9",
          "reviewCount": "200",
          "bestRating": "5"
        }
      },
      {
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "How much does a tattoo cost at TattooInkFixers in Noida?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Tattoo pricing at TattooInkFixers depends on size, complexity, and style. Contact us for a free consultation and custom quote."
            }
          },
          {
            "@type": "Question",
            "name": "Where is TattooInkFixers located?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "TattooInkFixers is located in Sector 27, Noida, Uttar Pradesh, India. Open daily 11 AM to 10 PM."
            }
          },
          {
            "@type": "Question",
            "name": "Does TattooInkFixers do cover-up tattoos?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes! Cover-up tattoos are one of our specialties. Ryan Halder has extensive experience transforming old or unwanted tattoos into beautiful new artwork."
            }
          }
        ]
      }
    ]
  };

  useEffect(() => {
    const sections = ["hero", "work", "styles", "reels", "studio"];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActiveSection(e.target.id); }),
    { threshold: 0.4 }
  );
  sections.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
  return () => io.disconnect();
}, []);


useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("visible");
        });
      },
      { threshold: 0.15 }
    );
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <CursorFollower />

      {/* NAV */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 md:px-12 py-5 flex justify-between items-center bg-linear-to-b from-background/95 to-transparent">
        <a href="#hero" className="flex items-center gap-2.5">
          <img src={logoCat} alt="TattooInkFixers logo" className="h-8 w-8 md:h-9 md:w-9 object-contain" style={{ filter: "invert(1)" }} />
          <span className="font-display text-xs md:text-sm tracking-[0.25em]">
            TATTOOINKFIXERS<span className="text-ink">.</span>
          </span>
        </a>

        {/* Desktop Nav Links */}
        <ul className="hidden md:flex gap-9 list-none">
          {["Work", "Styles", "Reels", "Studio"].map((l) => (
            <li key={l}>
              <a href={`#${l.toLowerCase()}`}
  className={`text-[11px] tracking-[0.2em] uppercase transition-colors ${
    activeSection === l.toLowerCase() ? "text-ink" : "text-muted-foreground hover:text-ink"
  }`}>
                {l}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop Book Now */}
        <a
          href="#booking"
          className="hidden md:inline-block border border-ink text-ink px-5 py-2.5 text-[11px] tracking-[0.2em] uppercase hover:bg-ink hover:text-primary-foreground transition-all hover:ink-glow"
        >
          Book Now
        </a>

        {/* Mobile Hamburger */}
        <button
  className="md:hidden flex flex-col gap-1.5 p-2"
  onClick={() => setMenuOpen(!menuOpen)}
  aria-label="Toggle navigation menu"
  aria-expanded={menuOpen}
  aria-controls="mobile-menu"
>
          <span className="block w-5 h-px bg-white" />
          <span className="block w-5 h-px bg-white" />
          <span className="block w-5 h-px bg-white" />
        </button>

        {/* Mobile Dropdown */}
        {menuOpen && (
          <div id="mobile-menu" className="absolute top-full left-0 right-0 bg-background/95 flex flex-col items-center gap-6 py-8 md:hidden">
            {["Work", "Styles", "Reels", "Studio"].map((l) => (
              <a
                key={l}
                href={`#${l.toLowerCase()}`}
                className="text-muted-foreground text-[11px] tracking-[0.2em] uppercase"
                onClick={() => setMenuOpen(false)}
              >
                {l}
              </a>
            ))}
            <a
              href="#booking"
              className="border border-ink text-ink px-5 py-2.5 text-[11px] tracking-[0.2em] uppercase"
              onClick={() => setMenuOpen(false)}
            >
              Book Now
            </a>
          </div>
        )}
      </nav>

      {/* HERO */}
      <section id="hero" className="min-h-screen flex items-center relative overflow-hidden px-6 md:px-12">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_50%,oklch(0.58_0.19_25/0.15),transparent_60%),radial-gradient(ellipse_at_20%_80%,oklch(0.58_0.19_25/0.07),transparent_50%)]" />
        <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(oklch(0.58_0.19_25/0.05)_1px,transparent_1px),linear-gradient(90deg,oklch(0.58_0.19_25/0.05)_1px,transparent_1px)] bg-size-[80px_80px]" />

        <div className="absolute right-0 top-0 bottom-0 w-1/2 hidden md:block overflow-hidden">
          <img src={heroImg} alt="Tiger tattoo by TattooInkFixers" className="w-full h-full object-cover object-top" style={{ filter: "grayscale(15%) brightness(0.65)" }} />
          <div className="absolute inset-0 bg-linear-to-r from-background via-transparent to-background/60" />
          <div className="absolute inset-0 bg-linear-to-b from-background via-transparent to-background" />
        </div>

        <div className="relative z-10 max-w-2xl pt-24 md:pt-0">
          <div className="text-[10px] tracking-[0.4em] text-ink uppercase mb-6 anim-slide-up" style={{ animationDelay: "0.2s" }}>
            ✦ Since 2015 · Sector 27, Noida
          </div>
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl leading-[1.05] mb-2 anim-slide-up" style={{ animationDelay: "0.4s" }}>
            
           TATTOO <span className="text-ink">INK</span>
            <br />
            <span className="text-stroke">FIXERS</span>
          </h1>
          <p className="font-accent text-xl md:text-2xl tracking-[0.4em] text-muted-foreground mb-8 anim-slide-up" style={{ animationDelay: "0.6s" }}>
            FIX · CREATE · TRANSFORM
          </p>
          <p className="text-sm leading-[1.8] text-foreground/60 max-w-md mb-10 anim-slide-up" style={{ animationDelay: "0.8s" }}>
            A decade of custom tattoo & piercing craft in Noida. Black & grey, cover-ups,
            mythological, realism — every piece etched with precision and soul.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 anim-slide-up" style={{ animationDelay: "1s" }}>
            <a href="#booking" className="bg-ink text-primary-foreground px-10 py-4 text-xs tracking-[0.25em] uppercase hover:ink-glow transition-all text-center">
              Book Free Consult
            </a>
            <a href="#work" className="border border-foreground/20 text-foreground px-10 py-4 text-xs tracking-[0.25em] uppercase hover:border-ink hover:text-ink transition-all text-center">
              See the Work
            </a>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2">
          <div className="w-px h-16 bg-linear-to-b from-transparent to-ink scroll-pulse" />
          <span className="text-[9px] tracking-[0.3em] text-muted-foreground uppercase">Scroll</span>
        </div>
      </section>

      {/* MARQUEE STRIP */}
      <section aria-label="Studio highlights" className="bg-black border-y border-ink/30 overflow-hidden py-5">
        <div className="flex whitespace-nowrap marquee-track">
          {Array.from({ length: 2 }).map((_, dup) => (
            <div key={dup} className="flex shrink-0 items-center" aria-hidden={dup === 1}>
              {MARQUEE_ITEMS.map((item, i) => (
                <span key={`${dup}-${i}`} className="flex items-center">
                  <span className="font-accent text-lg md:text-3xl tracking-[0.25em] uppercase px-4 md:px-6" style={{ color: "#dc2626" }}>
                    {item}
                  </span>
                  <span className="text-ink/60 text-xl">•</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <AboutSection />

      {/* STATS */}
      <section className="py-20 px-6 md:px-12 border-y border-ink/40 flex justify-center items-center gap-8 md:gap-0 flex-wrap md:flex-nowrap bg-linear-to-r from-transparent via-ink/5 to-transparent max-w-6xl mx-auto">
        {[
          ["10+", "Years"],
          ["1000+", "Clients"],
          ["100%", "Custom Work"],
        ].map(([n, l], i, arr) => (
          <div key={l} className="text-center reveal flex-1 min-w-35 relative">
            <span className="font-accent text-5xl md:text-6xl text-ink leading-none block" style={{ textShadow: "0 0 30px var(--ink-glow)" }}>
              {n}
            </span>
            <span className="text-[10px] md:text-xs tracking-[0.3em] text-muted-foreground uppercase mt-2 block">
              {l}
            </span>
            {i < arr.length - 1 && (
              <span className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 h-16 w-px bg-ink/50" />
            )}
          </div>
        ))}
      </section>

      {/* GALLERY */}
      <section id="work" >
      <Gallery />
      </section>
      
<Artists />
      {/* SERVICES */}
      <section id="styles" className="py-24 px-6 md:px-12 bg-card relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-accent text-[200px] md:text-[300px] text-ink/5 pointer-events-none whitespace-nowrap tracking-[0.2em]">
          TATTOO
        </div>
        <header className="text-center mb-16 reveal relative">
          <span className="text-[10px] tracking-[0.4em] text-ink uppercase block mb-4">What We Do</span>
          <h2 className="font-display text-3xl md:text-5xl leading-tight">
            Our <span className="text-stroke">Services</span>
          </h2>
        </header>
        <ul className="sr-only">
    <li>Custom Tattoo Design in Noida</li>
    <li>Black and Grey Realism Tattoos Noida</li>
    <li>Fine Line Tattoos Noida</li>
    <li>Portrait Tattoos Noida</li>
    <li>Cover Up Tattoos Noida</li>
    <li>Piercing Noida Sector 27</li>
    <li>Tattoo Training Noida</li>
    <li>Matching Tattoos Noida</li>
    <li>Tribal Armband Tattoos Noida</li>
    <li>Hindi Calligraphy Tattoos Noida</li>
  </ul>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto relative">
          {SERVICES.map((s) => (
            <div
              key={s.n}
              data-cursor-hover
              className="relative overflow-hidden aspect-3/4 border border-ink/30 group reveal bg-background"
            >
              <svg className="absolute inset-0 w-full h-full opacity-20 pointer-events-none" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <pattern id={`p-${s.n}`} width="24" height="24" patternUnits="userSpaceOnUse">
                    <path d="M0 12h24M12 0v24" stroke="currentColor" strokeWidth="0.4" className="text-ink" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill={`url(#p-${s.n})`} />
              </svg>
              <img
                src={s.img}
                alt={s.name}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                style={{ filter: "grayscale(0.4) brightness(0.65) contrast(1.1)" }}
              />
              <div className="absolute inset-0 bg-linear-to-t from-background via-background/30 to-transparent" />
              <div className="absolute top-4 left-4 font-accent text-xl text-ink tracking-widest z-10" style={{ fontFamily: "Courier New, monospace" }}>
                — {s.n}
              </div>
              <div className="absolute bottom-6 left-6 right-6 z-10 group-hover:opacity-0 transition-opacity duration-300">
                <h3 className="font-display text-xl md:text-2xl leading-tight" style={{ fontFamily: "Georgia, serif" }}>
                  {s.name}
                </h3>
                <div className="h-px w-10 bg-ink mt-3" />
              </div>
              <div className="absolute inset-0 bg-[#7a1a14]/95 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out flex flex-col items-center justify-center text-center p-6 z-20">
                <span className="text-[10px] tracking-[0.4em] uppercase text-ink-bright mb-4" style={{ fontFamily: "Courier New, monospace" }}>
                  Service · {s.n}
                </span>
                <h3 className="font-display text-2xl md:text-3xl mb-3 text-foreground" style={{ fontFamily: "Georgia, serif" }}>
                  {s.name}
                </h3>
                <p className="text-xs md:text-sm text-foreground/80 mb-8 tracking-wider" style={{ fontFamily: "Courier New, monospace" }}>
                  {s.subtitle}
                </p>
                <a
                  href="#booking"
                  className="inline-block border border-ink-bright text-ink-bright uppercase text-[11px] tracking-[0.3em] px-6 py-3 hover:bg-ink-bright hover:text-background transition-colors"
                  style={{ fontFamily: "Courier New, monospace" }}
                >
                  Book Now
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <Testimonials />

      {/* REELS */}
      <section id="reels" className="py-24 px-6 md:px-12 bg-background">
        <header className="text-center mb-16 reveal">
          <span className="text-[10px] tracking-[0.4em] text-ink uppercase block mb-4">In Motion</span>
          <h2 className="font-display text-3xl md:text-5xl leading-tight">
            Watch the <span className="text-stroke">Work</span>
          </h2>
          <p className="text-xs text-muted-foreground mt-4 tracking-wider">previews · hover to replay</p>
        </header>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-5xl mx-auto">
          {REELS.map((src, i) => (
            <div
              key={src}
              data-cursor-hover
              className="relative aspect-9/16 overflow-hidden border border-border hover:border-ink hover:scale-[1.02] transition-all duration-300 group reveal bg-black brightness-75"
            >
              <AutoplayReel src={src} duration={15} />
              <div className="absolute inset-0 bg-linear-to-t from-background/85 to-transparent opacity-100 md:opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-end p-4">
                <div className="w-12 h-12 border-2 border-ink rounded-full flex items-center justify-center bg-ink/20 mb-2">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="text-foreground">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
                <div className="text-[10px] tracking-[0.2em] uppercase">Reel {i + 1}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* BOOKING */}
      <section id="booking" className="py-24 px-6 md:px-12 bg-card">
        <div className="max-w-2xl mx-auto">
          <header className="text-center mb-12 reveal">
            <span className="text-[10px] tracking-[0.4em] text-ink uppercase block mb-4">Get Started</span>
            <h2 className="font-display text-3xl md:text-5xl leading-tight">
              Book a <span className="text-stroke">Session</span>
            </h2>
          </header>
          <form
            className="space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              const f = new FormData(e.currentTarget);
              const msg = encodeURIComponent(
                `Hi TattooInkFixers! I'm ${f.get("name")} (${f.get("phone")}). Placement: ${f.get("placement")}. Idea: ${f.get("idea")}`
              );
              window.open(`https://wa.me/919354714279?text=${msg}`, "_blank");
            }}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 reveal">
              <Field name="name" label="Your Name" placeholder="Enter your name"  required autoComplete="name" />
              <Field name="phone" label="Phone / WhatsApp" placeholder="+91 XXXXX XXXXX" type="tel" required autoComplete="tel" />
            </div>
            <Field name="placement" label="Placement (Body Part)" placeholder="e.g. Forearm, Back, Shoulder" />
            <div className="reveal">
              <label className="text-[10px] tracking-[0.3em] text-muted-foreground uppercase block mb-2">
                Your Idea / Reference
              </label>
              <textarea
                name="idea"
                placeholder="Describe your tattoo idea..."
                rows={4}
                className="w-full bg-transparent border border-border focus:border-ink focus:shadow-[0_0_0_1px_var(--ink)] outline-none px-4 py-3 text-sm text-foreground transition-all resize-y min-h-30"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-ink text-primary-foreground py-5 font-display text-sm tracking-[0.3em] hover:bg-ink-bright hover:ink-glow transition-all"
            >
              BOOK MY SESSION →
            </button>
          </form>
          <div className="text-center mt-8 pt-8 border-t border-border text-muted-foreground text-sm reveal">
            Prefer to chat directly?
            <br />
            <a
              href="https://wa.me/919354714279?text=Hi%20TattooInkFixers!%20I%20want%20to%20book%20a%20session."
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-2 bg-[#25D366] text-white px-8 py-3.5 text-xs tracking-[0.2em] uppercase mt-4 hover:opacity-90 hover:shadow-[0_0_20px_rgba(37,211,102,0.3)] transition-all"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="white">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
        </svg> Message on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* LOCATION */}
      <section id="studio" className="py-20 px-6 md:px-12 border-t border-border flex justify-center gap-12 md:gap-20 flex-wrap items-center">
        <div className="max-w-md reveal">
          <h3 className="font-display text-xl md:text-2xl mb-4">Find the Studio</h3>
          {[
            [<svg key="loc" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>, "Sector 27, Noida, Uttar Pradesh, India"],
            [<svg key="time" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>, "Open daily · 11 AM – 10 PM"],
            [<svg key="phone" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.77 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.69a16 16 0 0 0 6.29 6.29l1.06-1.06a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>, "Call - 9354714279 or 9953698262"],
            [<svg key="star" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z"/></svg>, "Founded by @ryantattoo4u · Est. 2015"],
          ].map(([icon, text]) => (
            <div key={text as string} className="flex gap-3 mb-3 text-sm text-foreground/70 leading-relaxed">
              <span className="text-ink mt-0.5">{icon}</span>
              <span>{text}</span>
            </div>
          ))}
          <a
            href="https://goo.gl/maps/8ZEWEg3t9MD6tezv8"
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-2 border border-border px-5 py-3 text-[11px] tracking-[0.2em] text-muted-foreground hover:text-ink hover:border-ink uppercase mt-5 transition-colors"
          >
            <span className="w-2 h-2 bg-ink rounded-full" /> Open in Google Maps ↗
          </a>
        </div>
        <div className="reveal">
          <iframe title="TattooInkFixers location" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3503.9814550949964!2d77.32451717495441!3d28.57031958690419!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce44bf76b07dd%3A0xc46d93ccf270ec1f!2sTattooinkfixers!5e0!3m2!1sen!2sin!4v1779788826323!5m2!1sen!2sin" width="600" height="450"  className="w-[320px] h-65 md:w-100 md:h-75 border border-border grayscale-30 brightness-75" allowFullScreen={true} loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
        
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-10 px-6 md:px-12 border-t border-border flex justify-between items-center flex-wrap gap-5 bg-card">
        <div className="font-display text-xs tracking-[0.25em]">
          TATTOO<span className="text-ink">INK</span>FIXERS
        </div>
        <div className="text-[11px] text-muted-foreground">
          © 2026 TattooInkFixers · Sector 27, Noida
        </div>
        <div className="flex gap-5">
          {[
  { label: "Instagram", href: "https://instagram.com/tattooinkfixersofficial/", icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg> },
  { label: "WhatsApp", href: "https://wa.me/919354714279", icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/></svg> },
  { label: "Facebook", href: "https://www.facebook.com/share/1EDaz7X9Ux/?mibextid=wwXIfr", icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg> },
].map(({ label, href, icon }) => (
  <a key={label} href={href} target="_blank" rel="noopener"
    className="flex items-center gap-1.5 text-[11px] tracking-[0.2em] text-muted-foreground hover:text-ink uppercase transition-colors"
  >
    {icon}{label}
  </a>
))}
        </div>
        <div className="w-full text-center text-[10px] tracking-[0.2em] text-muted-foreground/50 border-t border-border/40 pt-5">
          Designed & Developed by{" "}
          <a
            href="https://www.linkedin.com/in/manish-birthal/"
            target="_blank"
            rel="noopener"
            className="text-muted-foreground hover:text-ink transition-colors uppercase tracking-[0.2em]"
          >
            Manish Verma
          </a>
        </div>
      </footer>



{/* Floating WhatsApp */}
<a
  href="https://wa.me/919354714279?text=Hi%20TattooInkFixers!"
  target="_blank"
  rel="noopener noreferrer"
  aria-label="Chat with TattooInkFixers on WhatsApp – Tattoo Studio Noida"
  className="fixed bottom-7 right-7 z-40 flex items-center gap-2 bg-[#25D366] text-white px-5 py-4 rounded-full shadow-[0_4px_24px_rgba(37,211,102,0.4)] text-sm hover:px-6 hover:shadow-[0_6px_32px_rgba(37,211,102,0.6)] transition-all"
>
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="white">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
  </svg>
  <span className="hidden md:inline">Chat</span>
</a>
      {/* Floating WhatsApp
      <a
        href="https://wa.me/919354714279?text=Hi%20TattooInkFixers!"
  target="_blank"
  rel="noopener noreferrer"
  aria-label="Chat with TattooInkFixers on WhatsApp – Tattoo Studio Noida"
>
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="white">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
        </svg>
        <span className="hidden md:inline">Chat</span>
      </a> */}
    </div>
  );
}

function Field({ name, label, placeholder, type = "text", required, autoComplete}: { name: string; label: string; placeholder: string; type?: string; required?: boolean; autoComplete?: string; }) {
  return (
    <div className="reveal">
      <label className="text-[10px] tracking-[0.3em] text-muted-foreground uppercase block mb-2">{label}</label>
      <input
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
         autoComplete={autoComplete} 
        className="w-full bg-transparent border border-border focus:border-ink focus:shadow-[0_0_0_1px_var(--ink)] outline-none px-4 py-3 text-sm text-foreground transition-all"
      />
    </div>
  );
}

function AboutSection() {
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setIdx((i) => (i + 1) % STUDIO_PHOTOS.length), 3500);
    return () => clearInterval(id);
  }, []);
  return (
    <section id="about" className="py-24 md:py-32 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
        <div className="reveal">
          <div className="flex items-center gap-3 mb-6">
            <span className="h-px w-12 bg-ink" />
            <span className="text-[10px] tracking-[0.4em] text-ink uppercase">About the Studio</span>
          </div>
          <h2 className="font-display text-4xl md:text-6xl leading-[1.05] mb-8">
            
           Tattoo <span className="text-ink">Ink</span>Fixers
          </h2>
          <div className="space-y-5 text-sm md:text-[15px] leading-[1.85] text-foreground/75">
            <p>One of the leading custom tattoo studios in Noida.</p>
            <p>
              Owned and mentored by <span className="text-ink">Ryan Halder</span>, our studio is built on creativity,
              precision, and personalized tattoo artistry. With a team of skilled digital and creative artists, we focus on
              creating tattoos that are unique to every individual.
            </p>
            <p>
              At TattooInkFixers, we believe a tattoo is more than just ink — it's a reflection of your story, personality,
              emotions, and memories. From custom designs and fine line work to detailed portraits and black & grey
              realism, every tattoo is carefully designed to match your vision.
            </p>
            <p>Our goal is simple: to turn your ideas into timeless artwork you can proudly wear for life.</p>
            <p>
              The love and trust we've received from our clients, even within a limited body of work, continues to inspire
              us to grow and create at a higher level every day.
            </p>
            <p className="text-ink">Explore our portfolio and let us bring your dream tattoo to life.</p>
          </div>
        </div>
        <div className="reveal relative aspect-square md:aspect-square overflow-hidden border border-ink/30 bg-card">
          {STUDIO_PHOTOS.map((src, i) => (
            <img
              key={src}
              src={src}
              alt={`TattooInkFixers studio interior ${i + 1}`}
              className="absolute inset-0 w-full h-full object-cover transition-opacity duration-1000"
              style={{ opacity: idx === i ? 1 : 0 }}
            />
          ))}
          <div className="absolute inset-0 pointer-events-none bg-linear-to-t from-background/40 via-transparent to-transparent" />
          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between z-10">
            <span className="text-[10px] tracking-[0.3em] uppercase text-foreground/80 backdrop-blur-sm bg-background/40 px-2 py-1 border border-foreground/15">
              Studio · Sector 27 Noida
            </span>
            <div className="flex gap-1.5">
              {STUDIO_PHOTOS.map((_, i) => (
                <span
                  key={i}
                  className={`h-1 transition-all duration-500 ${idx === i ? "w-6 bg-ink" : "w-3 bg-foreground/30"}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


// import { createFileRoute } from "@tanstack/react-router";
// import { useEffect, useState } from "react";
// import { CursorFollower } from "@/components/CursorFollower";
// import { AutoplayReel } from "@/components/AutoplayReel";
// import { Gallery } from "@/components/Gallery";
// import { Testimonials } from "@/components/Testimonials";
// import tigerImg from "@/assets/tattoo-tiger.png";
// import lionImg from "@/assets/tattoo-lion.png";
// import treeImg from "@/assets/tattoo-tree.png";
// import galaxyImg from "@/assets/tattoo-galaxy.png";
// import trishulImg from "@/assets/tattoo-trishul.png";
// import logoCat from "@/assets/logo-cat.png";
// import studio1 from "@/assets/studio-1.png";
// import studio2 from "@/assets/studio-2.png";
// import studio3 from "@/assets/studio-3.png";
// import studio4 from "@/assets/studio-4.png";

// const STUDIO_PHOTOS = [studio1, studio2, studio3, studio4];

// const MARQUEE_ITEMS = [
//   "Fix. Create. Transform.",
//   "1000+ Clients",
//   "Custom Tattoos",
//   "Fine Line Work",
//   "Portrait Realism",
//   "Piercing",
//   "Tattoo Training",
//   "Sector 27 Noida",
// ];

// export const Route = createFileRoute("/")({
//   component: Index,
// });

// type Tile = { src: string; style: string; title: string; year: string; area: string; featured?: boolean };
// const PORTFOLIO: Tile[] = [
//   // 12-col × 10-row magazine layout on md+
//   { src: tigerImg,   style: "Black & Grey · Realism", title: "Roaring Tiger",   year: "'25", area: "md:col-start-1 md:col-end-8  md:row-start-1 md:row-end-7",  featured: true },
//   { src: lionImg,    style: "Geometric",              title: "Lion of Light",   year: "'25", area: "md:col-start-9 md:col-end-13 md:row-start-2 md:row-end-9" },
//   { src: trishulImg, style: "Mythological",           title: "Maa Trishul",     year: "'24", area: "md:col-start-1 md:col-end-4  md:row-start-7 md:row-end-11" },
//   { src: galaxyImg,  style: "Watercolor",             title: "Cosmic Trishul",  year: "'24", area: "md:col-start-4 md:col-end-7  md:row-start-7 md:row-end-11" },
//   { src: treeImg,    style: "Abstract · Music",       title: "Tree of Sound",   year: "'25", area: "md:col-start-7 md:col-end-13 md:row-start-9 md:row-end-11" },
// ];

// const SERVICES = [
//   { n: "01", name: "Custom Tattoo", subtitle: "Fine Line · Realism · Portrait", img: tigerImg },
//   { n: "02", name: "Piercing",      subtitle: "Safe · Sterile · Stylish",       img: trishulImg },
//   { n: "03", name: "Tattoo Training", subtitle: "Learn · Practice · Master",    img: lionImg },
// ];

// const REELS = ["/videos/reel1.mp4", "/videos/reel2.mp4", "/videos/reel3.mp4"];

// function Index() {
//   useEffect(() => {
//     const io = new IntersectionObserver(
//       (entries) => {
//         entries.forEach((e) => {
//           if (e.isIntersecting) e.target.classList.add("visible");
//         });
//       },
//       { threshold: 0.15 }
//     );
//     document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
//     return () => io.disconnect();
//   }, []);

//   return (
//     <div className="min-h-screen bg-background text-foreground">
//       <CursorFollower />

//       {/* NAV */}
//       <nav className="fixed top-0 left-0 right-0 z-50 px-6 md:px-12 py-5 flex justify-between items-center bg-gradient-to-b from-background/95 to-transparent">
//         <a href="#hero" className="flex items-center gap-2.5">
//           <img src={logoCat} alt="TattooInkFixers logo" className="h-8 w-8 md:h-9 md:w-9 object-contain" style={{ filter: "invert(1)" }} />
//           <span className="font-display text-xs md:text-sm tracking-[0.25em]">TATTOOINKFIXERS<span className="text-ink">.</span></span>
//         </a>
//         <ul className="hidden md:flex gap-9 list-none">
//           {["Work", "Styles", "Reels", "Studio"].map((l) => (
//             <li key={l}>
//               <a href={`#${l.toLowerCase()}`} className="text-muted-foreground hover:text-ink text-[11px] tracking-[0.2em] uppercase transition-colors">
//                 {l}
//               </a>
//             </li>
//           ))}
//         </ul>
//         <a href="#booking" className="border border-ink text-ink px-5 py-2.5 text-[11px] tracking-[0.2em] uppercase hover:bg-ink hover:text-primary-foreground transition-all hover:ink-glow">
//           Book Now
//         </a>
//       </nav>

//       {/* HERO */}
//       <section id="hero" className="min-h-screen flex items-center relative overflow-hidden px-6 md:px-12">
//         <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_50%,oklch(0.58_0.19_25/0.15),transparent_60%),radial-gradient(ellipse_at_20%_80%,oklch(0.58_0.19_25/0.07),transparent_50%)]" />
//         <div className="absolute inset-0 pointer-events-none [background-image:linear-gradient(oklch(0.58_0.19_25/0.05)_1px,transparent_1px),linear-gradient(90deg,oklch(0.58_0.19_25/0.05)_1px,transparent_1px)] [background-size:80px_80px]" />

//         <div className="absolute right-0 top-0 bottom-0 w-1/2 hidden md:block overflow-hidden">
//           <img src={tigerImg} alt="Tiger tattoo by TattooInkFixers" className="w-full h-full object-cover object-top" style={{ filter: "grayscale(15%) brightness(0.65)" }} />
//           <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-background/60" />
//           <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background" />
//         </div>

//         <div className="relative z-10 max-w-2xl pt-24 md:pt-0">
//           <div className="text-[10px] tracking-[0.4em] text-ink uppercase mb-6 anim-slide-up" style={{ animationDelay: "0.2s" }}>
//             ✦ Since 2015 · Sector 27, Noida
//           </div>
//           <h1 className="font-display text-5xl md:text-7xl lg:text-8xl leading-[1.05] mb-2 anim-slide-up" style={{ animationDelay: "0.4s" }}>
//             TATTOO<span className="text-ink">INK</span>
//             <br />
//             <span className="text-stroke">FIXERS</span>
//           </h1>
//           <p className="font-accent text-xl md:text-2xl tracking-[0.4em] text-muted-foreground mb-8 anim-slide-up" style={{ animationDelay: "0.6s" }}>
//             FIX · CREATE · TRANSFORM
//           </p>
//           <p className="text-sm leading-[1.8] text-foreground/60 max-w-md mb-10 anim-slide-up" style={{ animationDelay: "0.8s" }}>
//             A decade of custom tattoo & piercing craft in Noida. Black & grey, cover-ups,
//             mythological, realism — every piece etched with precision and soul.
//           </p>
//           <div className="flex flex-col sm:flex-row gap-4 anim-slide-up" style={{ animationDelay: "1s" }}>
//             <a href="#booking" className="bg-ink text-primary-foreground px-10 py-4 text-xs tracking-[0.25em] uppercase hover:ink-glow transition-all text-center">
//               Book Free Consult
//             </a>
//             <a href="#work" className="border border-foreground/20 text-foreground px-10 py-4 text-xs tracking-[0.25em] uppercase hover:border-ink hover:text-ink transition-all text-center">
//               See the Work
//             </a>
//           </div>
//         </div>

//         <div className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2">
//           <div className="w-px h-16 bg-gradient-to-b from-transparent to-ink scroll-pulse" />
//           <span className="text-[9px] tracking-[0.3em] text-muted-foreground uppercase">Scroll</span>
//         </div>
//       </section>

//       {/* MARQUEE STRIP */}
//       <section aria-label="Studio highlights" className="bg-black border-y border-ink/30 overflow-hidden py-5">
//         <div className="flex whitespace-nowrap marquee-track">
//           {Array.from({ length: 2 }).map((_, dup) => (
//             <div key={dup} className="flex shrink-0 items-center" aria-hidden={dup === 1}>
//               {MARQUEE_ITEMS.map((item, i) => (
//                 <span key={`${dup}-${i}`} className="flex items-center">
//                   <span className="font-accent text-2xl md:text-3xl tracking-[0.25em] uppercase px-6" style={{ color: "#dc2626" }}>
//                     {item}
//                   </span>
//                   <span className="text-ink/60 text-xl">•</span>
//                 </span>
//               ))}
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* ABOUT */}
//       <AboutSection />

//       {/* STATS */}
//       <section className="py-20 px-6 md:px-12 border-y border-ink/40 flex justify-center items-center gap-8 md:gap-0 flex-wrap md:flex-nowrap bg-gradient-to-r from-transparent via-ink/5 to-transparent max-w-6xl mx-auto">
//         {[
//           ["10+", "Years"],
//           ["1000+", "Clients"],
//           ["100%", "Custom Work"],
//         ].map(([n, l], i, arr) => (
//           <div key={l} className="text-center reveal flex-1 min-w-[140px] relative">
//             <span className="font-accent text-5xl md:text-6xl text-ink leading-none block" style={{ textShadow: "0 0 30px var(--ink-glow)" }}>
//               {n}
//             </span>
//             <span className="text-[10px] md:text-xs tracking-[0.3em] text-muted-foreground uppercase mt-2 block">
//               {l}
//             </span>
//             {i < arr.length - 1 && (
//               <span className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 h-16 w-px bg-ink/50" />
//             )}
//           </div>
//         ))}
//       </section>

//       {/* PORTFOLIO / GALLERY */}
//       <Gallery />

//       {/* SERVICES */}
//       <section id="styles" className="py-24 px-6 md:px-12 bg-card relative overflow-hidden">
//         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-accent text-[200px] md:text-[300px] text-ink/5 pointer-events-none whitespace-nowrap tracking-[0.2em]">
//           TATTOO
//         </div>
//         <header className="text-center mb-16 reveal relative">
//           <span className="text-[10px] tracking-[0.4em] text-ink uppercase block mb-4">What We Do</span>
//           <h2 className="font-display text-3xl md:text-5xl leading-tight">
//             Our <span className="text-stroke">Services</span>
//           </h2>
//         </header>
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto relative">
//           {SERVICES.map((s) => (
//             <div
//               key={s.n}
//               data-cursor-hover
//               className="relative overflow-hidden aspect-[3/4] border border-ink/30 group reveal bg-background"
//             >
//               {/* SVG decorative dark pattern */}
//               <svg className="absolute inset-0 w-full h-full opacity-20 pointer-events-none" xmlns="http://www.w3.org/2000/svg">
//                 <defs>
//                   <pattern id={`p-${s.n}`} width="24" height="24" patternUnits="userSpaceOnUse">
//                     <path d="M0 12h24M12 0v24" stroke="currentColor" strokeWidth="0.4" className="text-ink" />
//                   </pattern>
//                 </defs>
//                 <rect width="100%" height="100%" fill={`url(#p-${s.n})`} />
//               </svg>

//               <img
//                 src={s.img}
//                 alt={s.name}
//                 className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
//                 style={{ filter: "grayscale(0.4) brightness(0.65) contrast(1.1)" }}
//               />
//               <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />

//               {/* Card number */}
//               <div className="absolute top-4 left-4 font-accent text-xl text-ink tracking-widest z-10" style={{ fontFamily: "Courier New, monospace" }}>
//                 — {s.n}
//               </div>

//               {/* Static title */}
//               <div className="absolute bottom-6 left-6 right-6 z-10 group-hover:opacity-0 transition-opacity duration-300">
//                 <h3 className="font-display text-xl md:text-2xl leading-tight" style={{ fontFamily: "Georgia, serif" }}>
//                   {s.name}
//                 </h3>
//                 <div className="h-px w-10 bg-ink mt-3" />
//               </div>

//               {/* Hover overlay sliding up from bottom */}
//               <div className="absolute inset-0 bg-[#7a1a14]/95 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out flex flex-col items-center justify-center text-center p-6 z-20">
//                 <span className="text-[10px] tracking-[0.4em] uppercase text-ink-bright mb-4" style={{ fontFamily: "Courier New, monospace" }}>
//                   Service · {s.n}
//                 </span>
//                 <h3 className="font-display text-2xl md:text-3xl mb-3 text-foreground" style={{ fontFamily: "Georgia, serif" }}>
//                   {s.name}
//                 </h3>
//                 <p className="text-xs md:text-sm text-foreground/80 mb-8 tracking-wider" style={{ fontFamily: "Courier New, monospace" }}>
//                   {s.subtitle}
//                 </p>
//                 <a
//                   href="#booking"
//                   className="inline-block border border-ink-bright text-ink-bright uppercase text-[11px] tracking-[0.3em] px-6 py-3 hover:bg-ink-bright hover:text-background transition-colors"
//                   style={{ fontFamily: "Courier New, monospace" }}
//                 >
//                   Book Now
//                 </a>
//               </div>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* TESTIMONIALS */}
//       <Testimonials />

//       {/* REELS */}
//       <section id="reels" className="py-24 px-6 md:px-12">
//         <header className="text-center mb-16 reveal">
//           <span className="text-[10px] tracking-[0.4em] text-ink uppercase block mb-4">In Motion</span>
//           <h2 className="font-display text-3xl md:text-5xl leading-tight">
//             Watch the <span className="text-stroke">Work</span>
//           </h2>
//           <p className="text-xs text-muted-foreground mt-4 tracking-wider">3-second previews · hover to replay</p>
//         </header>
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-5xl mx-auto">
//           {REELS.map((src, i) => (
//             <div
//               key={src}
//               data-cursor-hover
//               className="relative aspect-[9/16] overflow-hidden border border-border hover:border-ink hover:scale-[1.02] transition-all duration-300 group reveal bg-black"
//             >
//               <AutoplayReel src={src} duration={3} />
//               <div className="absolute inset-0 bg-gradient-to-t from-background/85 to-transparent opacity-100 md:opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-end p-4">
//                 <div className="w-12 h-12 border-2 border-ink rounded-full flex items-center justify-center bg-ink/20 mb-2">
//                   <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="text-foreground">
//                     <path d="M8 5v14l11-7z" />
//                   </svg>
//                 </div>
//                 <div className="text-[10px] tracking-[0.2em] uppercase">Reel {i + 1}</div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* BOOKING */}
//       <section id="booking" className="py-24 px-6 md:px-12 bg-card">
//         <div className="max-w-2xl mx-auto">
//           <header className="text-center mb-12 reveal">
//             <span className="text-[10px] tracking-[0.4em] text-ink uppercase block mb-4">Get Started</span>
//             <h2 className="font-display text-3xl md:text-5xl leading-tight">
//               Book a <span className="text-stroke">Session</span>
//             </h2>
//           </header>
//           <form
//             className="space-y-4"
//             onSubmit={(e) => {
//               e.preventDefault();
//               const f = new FormData(e.currentTarget);
//               const msg = encodeURIComponent(
//                 `Hi TattooInkFixers! I'm ${f.get("name")} (${f.get("phone")}). Placement: ${f.get("placement")}. Idea: ${f.get("idea")}`
//               );
//               window.open(`https://wa.me/919999999999?text=${msg}`, "_blank");
//             }}
//           >
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-4 reveal">
//               <Field name="name" label="Your Name" placeholder="Enter your name" required />
//               <Field name="phone" label="Phone / WhatsApp" placeholder="+91 XXXXX XXXXX" type="tel" required />
//             </div>
//             <Field name="placement" label="Placement (Body Part)" placeholder="e.g. Forearm, Back, Shoulder" />
//             <div className="reveal">
//               <label className="text-[10px] tracking-[0.3em] text-muted-foreground uppercase block mb-2">
//                 Your Idea / Reference
//               </label>
//               <textarea
//                 name="idea"
//                 placeholder="Describe your tattoo idea..."
//                 rows={4}
//                 className="w-full bg-transparent border border-border focus:border-ink focus:shadow-[0_0_0_1px_var(--ink)] outline-none px-4 py-3 text-sm text-foreground transition-all resize-y min-h-[120px]"
//               />
//             </div>
//             <button
//               type="submit"
//               className="w-full bg-ink text-primary-foreground py-5 font-display text-sm tracking-[0.3em] hover:bg-[var(--ink-bright)] hover:ink-glow transition-all"
//             >
//               SEND TO WHATSAPP
//             </button>
//           </form>
//           <div className="text-center mt-8 pt-8 border-t border-border text-muted-foreground text-sm reveal">
//             Prefer to chat directly?
//             <br />
//             <a
//               href="https://wa.me/919999999999?text=Hi%20TattooInkFixers!%20I%20want%20to%20book%20a%20session."
//               target="_blank"
//               rel="noopener"
//               className="inline-flex items-center gap-2 bg-[#25D366] text-white px-8 py-3.5 text-xs tracking-[0.2em] uppercase mt-4 hover:opacity-90 hover:shadow-[0_0_20px_rgba(37,211,102,0.3)] transition-all"
//             >
//               💬 Message on WhatsApp
//             </a>
//           </div>
//         </div>
//       </section>

//       {/* LOCATION */}
//       <section id="studio" className="py-20 px-6 md:px-12 border-t border-border flex justify-center gap-12 md:gap-20 flex-wrap items-center">
//         <div className="max-w-md reveal">
//           <h3 className="font-display text-xl md:text-2xl mb-4">Find the Studio</h3>
//           {[
//             ["📍", "Sector 27, Noida, Uttar Pradesh, India"],
//             ["🕐", "Open daily · 11 AM – 9 PM"],
//             ["📞", "Free consultation · DM or Call"],
//             ["✦", "Founded by @ryantattoo4u · Est. 2015"],
//           ].map(([icon, text]) => (
//             <div key={text} className="flex gap-3 mb-3 text-sm text-foreground/70 leading-relaxed">
//               <span className="text-ink">{icon}</span>
//               <span>{text}</span>
//             </div>
//           ))}
//           <a
//             href="https://goo.gl/maps/8ZEWEg3t9MD6tezv8"
//             target="_blank"
//             rel="noopener"
//             className="inline-flex items-center gap-2 border border-border px-5 py-3 text-[11px] tracking-[0.2em] text-muted-foreground hover:text-ink hover:border-ink uppercase mt-5 transition-colors"
//           >
//             <span className="w-2 h-2 bg-ink rounded-full" /> Open in Google Maps ↗
//           </a>
//         </div>
//         <div className="reveal">
//           <iframe
//             title="TattooInkFixers location"
//             src="https://www.google.com/maps?q=Sector+27,+Noida&output=embed"
//             className="w-[320px] h-[260px] md:w-[400px] md:h-[300px] border border-border grayscale-[30%]"
//             loading="lazy"
//           />
//         </div>
//       </section>

//       {/* FOOTER */}
//       <footer className="py-10 px-6 md:px-12 border-t border-border flex justify-between items-center flex-wrap gap-5 bg-card">
//         <div className="font-display text-xs tracking-[0.25em]">
//           TATTOO<span className="text-ink">INK</span>FIXERS
//         </div>
//         <div className="text-[11px] text-muted-foreground">
//           © 2026 TattooInkFixers · Sector 27, Noida
//         </div>
//         <div className="flex gap-5">
//           {[
//             ["Instagram", "https://instagram.com/tattooinkfixersofficial/"],
//             ["WhatsApp", "https://wa.me/919999999999"],
//             ["Maps", "https://goo.gl/maps/8ZEWEg3t9MD6tezv8"],
//           ].map(([l, h]) => (
//             <a key={l} href={h} target="_blank" rel="noopener" className="text-[11px] tracking-[0.2em] text-muted-foreground hover:text-ink uppercase transition-colors">
//               {l}
//             </a>
//           ))}
//         </div>
//       </footer>

//       {/* Floating WhatsApp */}
//       <a
//         href="https://wa.me/919999999999?text=Hi%20TattooInkFixers!"
//         target="_blank"
//         rel="noopener"
//         className="fixed bottom-7 right-7 z-40 flex items-center gap-2 bg-[#25D366] text-white px-5 py-4 rounded-full shadow-[0_4px_24px_rgba(37,211,102,0.4)] text-sm hover:px-6 hover:shadow-[0_6px_32px_rgba(37,211,102,0.6)] transition-all"
//         aria-label="Chat on WhatsApp"
//       >
//         💬 <span className="hidden md:inline">Chat</span>
//       </a>
//     </div>
//   );
// }

// function Field({ name, label, placeholder, type = "text", required }: { name: string; label: string; placeholder: string; type?: string; required?: boolean }) {
//   return (
//     <div className="reveal">
//       <label className="text-[10px] tracking-[0.3em] text-muted-foreground uppercase block mb-2">{label}</label>
//       <input
//         name={name}
//         type={type}
//         required={required}
//         placeholder={placeholder}
//         className="w-full bg-transparent border border-border focus:border-ink focus:shadow-[0_0_0_1px_var(--ink)] outline-none px-4 py-3 text-sm text-foreground transition-all"
//       />
//     </div>
//   );
// }

// function AboutSection() {
//   const [idx, setIdx] = useState(0);
//   useEffect(() => {
//     const id = setInterval(() => setIdx((i) => (i + 1) % STUDIO_PHOTOS.length), 3500);
//     return () => clearInterval(id);
//   }, []);
//   return (
//     <section id="about" className="py-24 md:py-32 px-6 md:px-12 max-w-7xl mx-auto">
//       <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
//         {/* Left: story */}
//         <div className="reveal">
//           <div className="flex items-center gap-3 mb-6">
//             <span className="h-px w-12 bg-ink" />
//             <span className="text-[10px] tracking-[0.4em] text-ink uppercase">About the Studio</span>
//           </div>
//           <h2 className="font-display text-4xl md:text-6xl leading-[1.05] mb-8">
//             Tattoo<span className="text-ink">Ink</span>Fixers
//           </h2>
//           <div className="space-y-5 text-sm md:text-[15px] leading-[1.85] text-foreground/75">
//             <p>One of the leading custom tattoo studios in Noida.</p>
//             <p>
//               Owned and mentored by <span className="text-ink">Ryan Halder</span>, our studio is built on creativity,
//               precision, and personalized tattoo artistry. With a team of skilled digital and creative artists, we focus on
//               creating tattoos that are unique to every individual.
//             </p>
//             <p>
//               At TattooInkFixers, we believe a tattoo is more than just ink — it's a reflection of your story, personality,
//               emotions, and memories. From custom designs and fine line work to detailed portraits and black &amp; grey
//               realism, every tattoo is carefully designed to match your vision.
//             </p>
//             <p>Our goal is simple: to turn your ideas into timeless artwork you can proudly wear for life.</p>
//             <p>
//               The love and trust we've received from our clients, even within a limited body of work, continues to inspire
//               us to grow and create at a higher level every day.
//             </p>
//             <p className="text-ink">Explore our portfolio and let us bring your dream tattoo to life.</p>
//           </div>
//         </div>

//         {/* Right: studio photo slideshow */}
//         <div className="reveal relative aspect-[4/5] md:aspect-[4/5] overflow-hidden border border-ink/30 bg-card">
//           {STUDIO_PHOTOS.map((src, i) => (
//             <img
//               key={src}
//               src={src}
//               alt={`TattooInkFixers studio interior ${i + 1}`}
//               className="absolute inset-0 w-full h-full object-cover transition-opacity duration-1000"
//               style={{ opacity: idx === i ? 1 : 0 }}
//             />
//           ))}
//           <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-background/40 via-transparent to-transparent" />
//           <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between z-10">
//             <span className="text-[10px] tracking-[0.3em] uppercase text-foreground/80 backdrop-blur-sm bg-background/40 px-2 py-1 border border-foreground/15">
//               Studio · Sector 27 Noida
//             </span>
//             <div className="flex gap-1.5">
//               {STUDIO_PHOTOS.map((_, i) => (
//                 <span
//                   key={i}
//                   className={`h-1 transition-all duration-500 ${idx === i ? "w-6 bg-ink" : "w-3 bg-foreground/30"}`}
//                 />
//               ))}
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }
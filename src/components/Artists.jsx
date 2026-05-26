import { useState } from "react";

const artists = [
  {
    id: "01",
    role: "Artist & Founder",
    name: "Ryan Halder",
    bio: "The creative force behind TattooInkFixers. Specializing in black & grey realism and portrait work, Ryan brings every client's vision to life with precision and passion.",
    instagram: "https://www.instagram.com/ryantattoo4u/?hl=en",
    photo: "/images/Ryanhalder.webp",
  },
  {
    id: "02",
    role: "Artist & Co-Founder",
    name: "Khushi Shahi Halder",
    bio: "A creative artist with an eye for detail and elegance. Khushi specializes in floral, fine line, and mandala work — turning delicate ideas into timeless skin art.",
    instagram: "https://www.instagram.com/tattoo_by_kay/?hl=en",
    photo: "/images/Khushishahihalder.webp",
  },
];

function ArtistCard({ artist }) {
  return (
    <div className="group relative overflow-hidden border border-ink/20 hover:border-ink/50 bg-card transition-all duration-500 hover:shadow-[0_8px_32px_rgba(192,57,43,0.08)]">
      
      {/* PHOTO */}
      <div className="relative w-full aspect-4/4 overflow-hidden bg-background">
        <img
          src={artist.photo}
          alt={artist.name}
          loading="eager"
          className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
        />
        {/* gradient overlay */}
        <div className="absolute inset-0 bg-linear-to-t from-card via-card/20 to-transparent" />
        {/* number badge */}
        <span
          className="absolute top-3 left-3 text-[9px] tracking-[0.2em] text-ink/50 uppercase z-10"
          style={{ fontFamily: "Courier New, monospace" }}
        >
          {artist.id}
        </span>
      </div>

      {/* INFO */}
      <div className="p-6 border-t border-ink/10">
        {/* role */}
        <p
          className="text-[9px] tracking-[0.3em] uppercase text-ink mb-2"
          style={{ fontFamily: "Courier New, monospace" }}
        >
          {artist.role}
        </p>

        {/* name */}
        <h3 className="font-display italic text-xl md:text-2xl text-foreground mb-3 leading-tight">
          {artist.name}
        </h3>

        {/* red divider */}
        <div className="h-px w-7 bg-ink mb-4" />

        {/* bio */}
        <p
          className="text-sm leading-[1.8] text-foreground/60 mb-6"
          style={{ fontFamily: "Courier New, monospace" }}
        >
          {artist.bio}
        </p>

        {/* instagram button */}
        <a
          href={artist.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 border border-ink text-ink px-5 py-2.5 text-[10px] tracking-[0.2em] uppercase hover:bg-ink hover:text-primary-foreground transition-all duration-300"
          style={{ fontFamily: "Courier New, monospace" }}
        >
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
            <circle cx="12" cy="12" r="4" />
            <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
          </svg>
          Instagram
        </a>
      </div>
    </div>
  );
}

export default function Artists() {
  return (
    <section className="py-24 md:py-32 px-6 md:px-12 bg-background">
      {/* Section header — same pattern as rest of site */}
      <div className="max-w-7xl mx-auto">
        <header className="mb-16 reveal">
          <div className="flex items-center gap-3 mb-4">
            <span className="h-px w-12 bg-ink" />
            <span
              className="text-[10px] tracking-[0.4em] text-ink uppercase"
              style={{ fontFamily: "Courier New, monospace" }}
            >
              The Artists
            </span>
          </div>
          <h2 className="font-display text-4xl md:text-6xl leading-tight">
            Meet the <span className="text-stroke">Artists</span>
          </h2>
          <div className="h-px w-20 bg-ink mt-5" />
        </header>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {artists.map((artist) => (
            <ArtistCard key={artist.id} artist={artist} />
          ))}
        </div>
      </div>
    </section>
  );
}





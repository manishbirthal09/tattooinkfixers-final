const REVIEWS = [
  {
    name: "FiTnessHouSe 23",
    city: "Noida",
    text: "Big thanks to Ryan from TattooInkFixers who made this possible. The one we chose was the best and the results are amazing. Fine artist with dedication who knows how to deal with clients.",
  },
  {
    name: "Roy",
    city: "Delhi NCR",
    text: "I wanted a wolf tattoo as a cover up. Took a chance on Ryan and he incredibly made it amazing. Very professional and the work is remarkable. Literally best at his work.",
  },
  {
    name: "Vidhi Rana",
    city: "Noida",
    text: "Absolutely wonderful experience. It was my first tattoo and I was nervous but they were sweet throughout. Ryan did an amazing job — finishing, details, everything on point.",
  },
  {
    name: "Karan Veer Singh",
    city: "Noida",
    text: "Made an impromptu plan and I'm very happy with the service. So professional with the time they take to satisfy you with design and placement. Ryan is so good — words can't do justice.",
  },
  {
    name: "Shreya Aggarwal",
    city: "Germany",
    text: "Recommended Ryan by a tattoo artist friend from Germany. Excellent translation of my ideas, careful with hygiene, patiently distracted me through the pain. Highly recommend.",
  },
  {
    name: "Snigdha Bose",
    city: "Kolkata",
    text: "Amazingly done. I went there with a different thing in mind, and how confidently Ryan improvised it with the basic idea intact. Can't express how happy it made me.",
  },
  {
    name: "Sonal Singh",
    city: "Noida",
    text: "My go to place for tattoos from now on. The studio is beautiful, exceptionally clean and sanitized. Sachin was an absolute magician with his hands on my Medusa tattoo.",
  },
  {
    name: "Garima Shah",
    city: "Noida",
    text: "First time tattooing — awesome experience. Ryan is talented, humble and a good human being. His art is up to the mark, very passionate in his work. Charges are reasonable.",
  },
  {
    name: "Udayan Choudhuri",
    city: "Delhi",
    text: "My first tattoo today — much more amazing than what I thought. Ryan you nailed it. Professional, expert, hygienic conditions, reasonable rate. Everything was perfect.",
  },
  {
    name: "Laura Duong",
    city: "International",
    text: "Always wanted my first tattoo done exactly how I wanted but Ryan made it even better than I could've imagined. It's perfect. Incredibly talented — highly recommend.",
  },
];

const ROW_1 = REVIEWS.slice(0, 5);
const ROW_2 = REVIEWS.slice(5, 10);

function Stars() {
  return (
    <div className="flex gap-1 mb-3" aria-label="5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="#c0392b">
          <path d="M12 2l2.9 7.1L22 10l-5.5 4.8L18.2 22 12 18l-6.2 4 1.7-7.2L2 10l7.1-.9L12 2z" />
        </svg>
      ))}
    </div>
  );
}

function Card({ r }: { r: (typeof REVIEWS)[number] }) {
  return (
    <article
      className="shrink-0 w-[320px] mx-4 group/card transition-all duration-300 hover:-translate-y-1"
      style={{
        background: "linear-gradient(145deg, #111111 0%, #0d0d0d 100%)",
        border: "1px solid #2a0e0e",
        borderRadius: "4px",
        padding: "28px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* left accent bar */}
      <div
        className="absolute left-0 top-0 bottom-0 w-0.75 bg-[#c0392b] opacity-70 group-hover/card:opacity-100 transition-opacity"
      />

      {/* decorative quote */}
      <svg
        width="32"
        height="32"
        viewBox="0 0 24 24"
        fill="none"
        className="mb-3 opacity-20"
      >
        <path
          d="M4 16c0 2.2 1.8 4 4 4s4-1.8 4-4V8H4v8zm10 0c0 2.2 1.8 4 4 4s4-1.8 4-4V8h-8v8z"
          fill="#c0392b"
        />
      </svg>

      <Stars />
      <p
        className="italic leading-relaxed"
        style={{
          fontFamily: "Georgia, serif",
          fontSize: "13px",
          color: "#c4b5a0",
          lineHeight: 1.85,
          display: "-webkit-box",
          WebkitLineClamp: 4,
          WebkitBoxOrient: "vertical",
          overflow: "hidden",
        }}
      >
        {r.text}
      </p>

      <div style={{ borderTop: "1px solid #2a0e0e", margin: "18px 0 14px" }} />

      <div style={{ fontFamily: "Courier New, monospace" }}>
        <div
          style={{
            textTransform: "uppercase",
            letterSpacing: "0.25em",
            fontSize: "11px",
            color: "#f0ebe4",
            fontWeight: 600,
          }}
        >
          {r.name}
        </div>
        <div
          style={{
            fontSize: "10px",
            color: "#8b6b5b",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            marginTop: "5px",
          }}
        >
          {r.city}
        </div>
      </div>
    </article>
  );
}

function Row({ items, reverse }: { items: typeof REVIEWS; reverse?: boolean }) {
  const loop = [...items, ...items];
  return (
    <div className="testimonial-row group relative overflow-hidden">
      <div
        className={`flex w-max ${reverse ? "testimonial-track-rev" : "testimonial-track"} group-hover:paused`}
      >
        {loop.map((r, i) => (
          <Card key={`${r.name}-${i}`} r={r} />
        ))}
      </div>
    </div>
  );
}

export function Testimonials() {
  return (
    <section
      id="testimonials"
      style={{
        background: "#0a0a0a",
        borderTop: "1px solid #1e0e0e",
        borderBottom: "1px solid #1e0e0e",
        padding: "64px 0",
      }}
    >
      <header className="px-6 md:px-10 mb-12 max-w-7xl mx-auto reveal">
        <div className="flex items-center  gap-3 mb-4">
        <span className="h-px w-12 bg-ink" />
        <div
          style={{
            color: "#c0392b",
            fontFamily: "Courier New, monospace",
            letterSpacing: "0.3em",
            fontSize: "11px",
            textTransform: "uppercase",
            marginBottom: "16px",
          }}
        >
           Client Stories
        </div>
        </div>  
        <h2 className="font-display text-4xl md:text-6xl leading-tight">
  What Our <span className="text-stroke">Clients Say</span>
</h2>
        <div
          style={{
            height: "1px",
            background: "#c0392b",
            width: "120px",
            marginTop: "20px",
          }}
        />
      </header>

      <div className="space-y-6">
        <Row items={ROW_1} />
        <Row items={ROW_2} reverse />
      </div>
    </section>
  );
}

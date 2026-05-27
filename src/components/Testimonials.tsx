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

// function Stars() {
//   return (
//     <div className="flex gap-1 mb-3" aria-label="5 stars">
//       {Array.from({ length: 5 }).map((_, i) => (
//         <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="#c0392b">
//           <path d="M12 2l2.9 7.1L22 10l-5.5 4.8L18.2 22 12 18l-6.2 4 1.7-7.2L2 10l7.1-.9L12 2z" />
//         </svg>
//       ))}
//     </div>
//   );
// }

function Card({ r }: { r: (typeof REVIEWS)[number] }) {
  const initial = r.name.charAt(0).toUpperCase();
  const colors = ["#4285F4","#EA4335","#FBBC05","#34A853"];
  const bg = colors[r.name.length % colors.length];

  return (
    <article
      className="shrink-0 w-[320px] mx-4 hover:-translate-y-1 transition-all duration-300"
      style={{
        background: "#e8e8e8",
        borderRadius: "12px",
        padding: "20px",
        boxShadow: "0 2px 12px rgba(0,0,0,0.12)",
        position: "relative",
      }}
    >
      {/* Google logo */}
      <div style={{ position: "absolute", top: "16px", right: "16px" }}>
        <svg width="18" height="18" viewBox="0 0 24 24">
          <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
          <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
          <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
          <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
        </svg>
      </div>

      {/* Avatar + Name */}
      <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "12px" }}>
        <div style={{
          width: "40px", height: "40px", borderRadius: "50%",
          background: bg, display: "flex", alignItems: "center",
          justifyContent: "center", color: "#fff",
          fontWeight: 700, fontSize: "16px", flexShrink: 0,
        }}>
          {initial}
        </div>
        <div>
          <div style={{ fontWeight: 600, fontSize: "14px", color: "#202124" }}>{r.name}</div>
          <div style={{ fontSize: "12px", color: "#555759" }}>{r.city}</div>
        </div>
      </div>

      {/* Stars */}
      <div style={{ display: "flex", gap: "2px", marginBottom: "10px" }}>
        {Array.from({ length: 5 }).map((_, i) => (
          <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill="#FBBC05">
            <path d="M12 2l2.9 7.1L22 10l-5.5 4.8L18.2 22 12 18l-6.2 4 1.7-7.2L2 10l7.1-.9L12 2z"/>
          </svg>
        ))}
      </div>

      {/* Review Text */}
      <p style={{
        fontSize: "13px", color: "#3c4043", lineHeight: 1.7,
        display: "-webkit-box", WebkitLineClamp: 4,
        WebkitBoxOrient: "vertical", overflow: "hidden",
      }}>
        {r.text}
      </p>
    </article>
  );
}


// function Card({ r }: { r: (typeof REVIEWS)[number] }) {
//   return (
//     <article
//       className="shrink-0 w-[320px] mx-4 group/card transition-all duration-300 hover:-translate-y-1"
//       style={{
//         background: "linear-gradient(145deg, #111111 0%, #0d0d0d 100%)",
//         border: "1px solid #2a0e0e",
//         borderRadius: "4px",
//         padding: "28px",
//         position: "relative",
//         overflow: "hidden",
//       }}
//     >
//       {/* left accent bar */}
//       <div
//         className="absolute left-0 top-0 bottom-0 w-0.75 bg-[#c0392b] opacity-70 group-hover/card:opacity-100 transition-opacity"
//       />

//       {/* decorative quote */}
//       <svg
//         width="32"
//         height="32"
//         viewBox="0 0 24 24"
//         fill="none"
//         className="mb-3 opacity-20"
//       >
//         <path
//           d="M4 16c0 2.2 1.8 4 4 4s4-1.8 4-4V8H4v8zm10 0c0 2.2 1.8 4 4 4s4-1.8 4-4V8h-8v8z"
//           fill="#c0392b"
//         />
//       </svg>

//       <Stars />
//       <p
//         className="italic leading-relaxed"
//         style={{
//           fontFamily: "Georgia, serif",
//           fontSize: "13px",
//           color: "#c4b5a0",
//           lineHeight: 1.85,
//           display: "-webkit-box",
//           WebkitLineClamp: 4,
//           WebkitBoxOrient: "vertical",
//           overflow: "hidden",
//         }}
//       >
//         {r.text}
//       </p>

//       <div style={{ borderTop: "1px solid #2a0e0e", margin: "18px 0 14px" }} />

//       <div style={{ fontFamily: "Courier New, monospace" }}>
//         <div
//           style={{
//             textTransform: "uppercase",
//             letterSpacing: "0.25em",
//             fontSize: "11px",
//             color: "#f0ebe4",
//             fontWeight: 600,
//           }}
//         >
//           {r.name}
//         </div>
//         <div
//           style={{
//             fontSize: "10px",
//             color: "#8b6b5b",
//             letterSpacing: "0.2em",
//             textTransform: "uppercase",
//             marginTop: "5px",
//           }}
//         >
//           {r.city}
//         </div>
//       </div>
//     </article>
//   );
// }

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
{/* Google Rating Summary */}
<div style={{ textAlign: "center", marginBottom: "40px" }}>
  <div style={{ display: "inline-flex", alignItems: "center", gap: "16px",
    background: "#111", border: "1px solid #2a0e0e",
    borderRadius: "12px", padding: "16px 32px" }}>
    
    {/* Google G */}
    <svg width="28" height="28" viewBox="0 0 24 24">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
    </svg>

    {/* Rating */}
    <div>
      <span style={{ fontSize: "32px", fontWeight: 700, color: "#f0ebe4", lineHeight: 1 }}>4.9</span>
      <span style={{ fontSize: "13px", color: "#8b6b5b", marginLeft: "6px" }}>/ 5</span>
    </div>

    {/* Divider */}
    <div style={{ width: "1px", height: "36px", background: "#2a0e0e" }} />

    {/* Stars + count */}
    <div>
      <div style={{ display: "flex", gap: "3px", marginBottom: "4px" }}>
        {Array.from({ length: 5 }).map((_, i) => (
          <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill="#FBBC05">
            <path d="M12 2l2.9 7.1L22 10l-5.5 4.8L18.2 22 12 18l-6.2 4 1.7-7.2L2 10l7.1-.9L12 2z"/>
          </svg>
        ))}
      </div>
      <div style={{ fontSize: "12px", color: "#8b6b5b", letterSpacing: "0.05em" }}>
        778 Google Reviews
      </div>
    </div>
  </div>
</div>
      <div className="space-y-6">
        <Row items={ROW_1} />
        <Row items={ROW_2} reverse />
      </div>
      {/* View All Reviews Button */}
<div style={{ textAlign: "center", marginTop: "48px" }}>
  <a
    href="https://www.google.com/maps/place/Tattooinkfixers/@28.5703149,77.3245172,17z/data=!4m8!3m7!1s0x390ce44bf76b07dd:0xc46d93ccf270ec1f!8m2!3d28.5703149!4d77.3270921!9m1!1b1!16s%2Fg%2F11c0p_cyq2?authuser=0&entry=ttu"
    target="_blank"
    rel="noopener noreferrer"
    style={{
      display: "inline-flex", alignItems: "center", gap: "10px",
      background: "#ffffff", color: "#3c4043",
      padding: "14px 28px", borderRadius: "8px",
      fontWeight: 600, fontSize: "14px",
      boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
      textDecoration: "none",
      transition: "box-shadow 0.2s",
    }}
    onMouseOver={e => (e.currentTarget.style.boxShadow = "0 4px 16px rgba(0,0,0,0.25)")}
    onMouseOut={e => (e.currentTarget.style.boxShadow = "0 2px 8px rgba(0,0,0,0.15)")}
  >
  
    <svg width="18" height="18" viewBox="0 0 24 24">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
    </svg>
    View All Google Reviews
  </a>
</div>
    </section>
  );
}

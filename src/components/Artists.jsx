import { useState } from "react";

const artists = [
  {
    id: "01",
    role: "Artist & Founder",
    name: "Ryan Halder",
    bio: "The creative force behind TattooInkFixers. Specializing in black & grey realism and portrait work, Ryan brings every client's vision to life with precision and passion.",
    instagram: "https://www.instagram.com/ryantattoo4u/?hl=en",
    photo: "/images/Ryanhalder.jpg",
  },
  {
    id: "02",
    role: "Artist & Co-Founder",
    name: "Khushi Shahi Halder",
    bio: "A creative artist with an eye for detail and elegance. Khushi specializes in floral, fine line, and mandala work — turning delicate ideas into timeless skin art.",
    instagram: "https://www.instagram.com/tattoo_by_kay/?hl=en",
    photo: "/images/Khushishahihalder.jpg",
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




// import { useState, useEffect } from "react";

// const artists = [
//   {
//     id: "01",
//     role: "Artist & Founder",
//     name: "Ryan Halder",
//     bio: "The creative force behind TattooInkFixers. Specializing in black & grey realism and portrait work, Ryan brings every client's vision to life with precision and passion.",
   
//     instagram: "https://www.instagram.com/ryantattoo4u/?hl=en",
//     photo: "/images/Ryanhalder.jpg",
//   },
//   {
//     id: "02",
//     role: "Artist & Co-Founder",
//     name: "Khushi Shahi Halder",
//     bio: "A creative artist with an eye for detail and elegance. Khushi specializes in floral, fine line, and mandala work — turning delicate ideas into timeless skin art.",
    
//     instagram: "https://www.instagram.com/tattoo_by_kay/?hl=en",
//     photo: "/images/Khushishahihalder.jpg",
//   },
// ];

// const PhotoPlaceholder = ({ id }) => (
//   <svg
//     viewBox="0 0 400 530"
//     xmlns="http://www.w3.org/2000/svg"
//     style={{ width: "100%", height: "100%", position: "absolute", top: 0, left: 0 }}
//   >
//     <rect width="400" height="530" fill="#0e0808" />
//     {id === "01" ? (
//       <>
//         <circle cx="200" cy="265" r="100" fill="none" stroke="#1e0808" strokeWidth="0.5" />
//         <circle cx="200" cy="265" r="150" fill="none" stroke="#180808" strokeWidth="0.5" />
//         <path d="M200 140 L210 175 L247 175 L218 196 L228 231 L200 210 L172 231 L182 196 L153 175 L190 175 Z" fill="none" stroke="#3a1010" strokeWidth="1" />
//         <line x1="200" y1="80" x2="200" y2="450" stroke="#160808" strokeWidth="0.3" />
//         <line x1="40" y1="265" x2="360" y2="265" stroke="#160808" strokeWidth="0.3" />
//       </>
//     ) : (
//       <>
//         <circle cx="200" cy="265" r="80" fill="none" stroke="#1e0808" strokeWidth="0.5" />
//         <path d="M160 200 Q200 160 240 200 Q260 240 200 290 Q140 240 160 200Z" fill="none" stroke="#2a1010" strokeWidth="0.8" />
//         <circle cx="200" cy="265" r="30" fill="none" stroke="#c0392b" strokeWidth="0.4" opacity="0.3" />
//         <line x1="120" y1="200" x2="280" y2="200" stroke="#160808" strokeWidth="0.3" />
//         <line x1="120" y1="330" x2="280" y2="330" stroke="#160808" strokeWidth="0.3" />
//       </>
//     )}
//   </svg>
// );

// const InstagramButton = ({ href }) => {
//   const [hovered, setHovered] = useState(false);
//   return (
//     <a
//       href={href}
//       target="_blank"
//       rel="noopener noreferrer"
//       className="font-display"
//       style={{
//         display: "inline-flex",
//         alignItems: "center",
//         gap: "7px",
//         fontSize: "8px",
//         letterSpacing: "0.2em",
//         textTransform: "uppercase",
//         color: hovered ? "#0a0a0a" : "#c0392b",
//         border: "1px solid #c0392b",
//         padding: "8px 16px",
//         background: hovered ? "#c0392b" : "transparent",
//         cursor: "pointer",
//         textDecoration: "none",
//         transition: "all 0.25s",
//         borderRadius: "2px",
//       }}
//       onMouseEnter={() => setHovered(true)}
//       onMouseLeave={() => setHovered(false)}
//     >
//       <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//         <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
//         <circle cx="12" cy="12" r="4" />
//         <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
//       </svg>
//       Instagram
//     </a>
//   );
// };

// const ArtistCard = ({ artist }) => {
//   const [hovered, setHovered] = useState(false);

//   return (
//     <div
//       onMouseEnter={() => setHovered(true)}
//       onMouseLeave={() => setHovered(false)}
//       style={{
//         background: "#0d0808",
//         border: `1px solid ${hovered ? "#5a1a1a" : "#1e0e0e"}`,
//         borderRadius: "10px",
//         overflow: "hidden",
//         transition: "border-color 0.3s, box-shadow 0.3s",
//         boxShadow: hovered
//           ? "0 8px 32px rgba(192,57,43,0.08)"
//           : "0 2px 12px rgba(0,0,0,0.4)",
//         maxWidth: "360px",
//         width: "100%",
//         margin: "0 auto",
//       }}
//     >
//       {/* PHOTO — smaller aspect ratio */}
//       <div
//         style={{
//           width: "100%",
//           aspectRatio: "4/4",
//           background: "#111",
//           position: "relative",
//           overflow: "hidden",
//           display: "flex",
//           alignItems: "center",
//           justifyContent: "center",
//           borderRadius: "10px 10px 0 0",
//         }}
//       >
//         {artist.photo ? (
//           <img
//             src={artist.photo}
//             alt={artist.name}
//             style={{
//               width: "100%",
//               height: "100%",
//               objectFit: "cover",
//               objectPosition: "top center",
//               display: "block",
//               transition: "transform 0.5s ease",
//               transform: hovered ? "scale(1.04)" : "scale(1)",
//             }}
//           />
//         ) : (
//           <>
//             <PhotoPlaceholder id={artist.id} />
//             <span style={{
//               position: "relative", zIndex: 2,
//               fontFamily: "'Courier New', monospace",
//               fontSize: "9px", letterSpacing: "0.2em",
//               color: "#2a1010", textTransform: "uppercase",
//             }}>
//               Artist Photo
//             </span>
//           </>
//         )}

//         {/* Gradient */}
//         <div style={{
//           position: "absolute", bottom: 0, left: 0, right: 0,
//           height: "40%",
//           background: "linear-gradient(to top, #0d0808 0%, transparent 100%)",
//           zIndex: 3,
//         }} />

//         {/* Number badge */}
//         <span style={{
//           position: "absolute", top: 12, left: 14,
//           fontFamily: "'Courier New', monospace",
//           fontSize: "9px", letterSpacing: "0.2em",
//           color: "rgba(192,57,43,0.45)", zIndex: 4,
//         }}>
//           {artist.id}
//         </span>
//       </div>

//       {/* INFO */}
//       <div style={{ padding: "20px 22px 24px", borderTop: "1px solid #1e0e0e" }}>

//         {/* Role */}
//         <p style={{
//           fontFamily: "'Courier New', monospace",
//           fontSize: "8px", letterSpacing: "0.3em",
//           textTransform: "uppercase", color: "#c0392b",
//           marginBottom: "6px",
//         }}>
//           {artist.role}
//         </p>

//         {/* Name */}
//         <h3 style={{
//           fontFamily: "Georgia, serif",
//           fontSize: "19px", fontWeight: 400,
//           color: "#f0ebe4", fontStyle: "italic",
//           marginBottom: "10px", lineHeight: 1.2,
//         }}>
//           {artist.name}
//         </h3>

//         {/* Divider */}
//         <div style={{ width: "28px", height: "1px", background: "#c0392b", marginBottom: "12px" }} />

//         {/* Bio */}
//         <p className="font-display" style={{
        
//           fontSize: "13px", lineHeight: 1.8,
//           color: "#6a4040", marginBottom: "16px",
//           letterSpacing: "0.02em",
//         }}>
//           {artist.bio}
//         </p>

//         {/* Tags */}
//         {/* <div style={{ display: "flex", flexWrap: "wrap", gap: "5px", marginBottom: "18px" }}>
//           {artist.tags.map((tag) => (
//             <span key={tag} style={{
//               fontFamily: "'Courier New', monospace",
//               fontSize: "7px", letterSpacing: "0.15em",
//               textTransform: "uppercase", color: "#5a3030",
//               border: "1px solid #2a0e0e",
//               padding: "3px 8px", borderRadius: "2px",
//             }}>
//               {tag}
//             </span>
//           ))}
//         </div> */}

//         <InstagramButton href={artist.instagram} />
//       </div>
//     </div>
//   );
// };

// export  default function Artists() {
//   const [isMobile, setIsMobile] = useState(false);

//   useEffect(() => {
//     const check = () => setIsMobile(window.innerWidth < 768);
//     check();
//     window.addEventListener("resize", check);
//     return () => window.removeEventListener("resize", check);
//   }, []);

//   return (
//     <section style={{
//       background: "#0a0a0a",
//       padding: isMobile ? "48px 20px" : "72px 60px",
//       fontFamily: "'Courier New', monospace",
//     }}>

//       {/* Section Label */}
//       <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "10px" }}>
//         <span style={{
//           fontSize: "10px", letterSpacing: "0.3em",
//           textTransform: "uppercase", color: "#c0392b", whiteSpace: "nowrap",
//         }}>
//            The Artists
//         </span>
//         <div style={{ flex: 1, height: "1px", background: "#2a0e0e" }} />
//       </div>

//       {/* Heading */}
//       <h2 style={{
//         fontFamily: "Georgia, serif",
//         fontSize: isMobile ? "30px" : "36px",
//         fontWeight: 400, color: "#f0ebe4",
//         fontStyle: "italic", marginBottom: "48px",
//       }}>
//         Meet The{" "}
//         <span style={{ color: "#c0392b", fontStyle: "normal" }}>Artists</span>
//       </h2>

//       {/* Cards — centered with max width */}
//       <div style={{
//         display: "grid",
//         gridTemplateColumns: isMobile ? "1fr" : "repeat(2, 1fr)",
//         gap: "24px",
//         maxWidth: "780px",
//         margin: "0 auto",
//       }}>
//         {artists.map((artist) => (
//           <ArtistCard key={artist.id} artist={artist} />
//         ))}
//       </div>

//     </section>
//   );
// }


// // import { useState, useEffect } from "react";

// // const artists = [
// //   {
// //     id: "01",
// //     role: "Artist & Founder",
// //     name: "Ryan Halder",
// //     bio: "The creative force behind TattooInkFixers. Specializing in black & grey realism and portrait work, Ryan brings every client's vision to life with precision and passion.",
// //     tags: ["Black & Grey", "Portraits", "Realism", "Fine Line"],
// //     instagram: "https://www.instagram.com/tattooinkfixersofficial",
// //     // Replace with actual image path: e.g. "/images/ryan.jpg"
// //     photo:"/images/Ryanhalder.jpg",
// //   },
// //   {
// //     id: "02",
// //     role: "Artist & Co-Founder",
// //     name: "Khushi Shahi Halder",
// //     bio: "A creative artist with an eye for detail and elegance. Khushi specializes in floral, fine line, and mandala work — turning delicate ideas into timeless skin art.",
// //     tags: ["Floral", "Fine Line", "Mandala", "Minimal"],
// //     instagram: "https://www.instagram.com/tattooinkfixersofficial",
// //     // Replace with actual image path: e.g. "/images/khushi.jpg"
// //     photo:"/images/Khushishahihalder.jpg" ,
// //   },
// // ];

// // const PhotoPlaceholder = ({ id }) => (
// //   <svg
// //     viewBox="0 0 400 530"
// //     xmlns="http://www.w3.org/2000/svg"
// //     style={{ width: "100%", height: "100%", position: "absolute", top: 0, left: 0 }}
// //   >
// //     <rect width="400" height="530" fill="#0e0808" />
// //     {id === "01" ? (
// //       <>
// //         <circle cx="200" cy="265" r="100" fill="none" stroke="#1e0808" strokeWidth="0.5" />
// //         <circle cx="200" cy="265" r="150" fill="none" stroke="#180808" strokeWidth="0.5" />
// //         <path
// //           d="M200 140 L210 175 L247 175 L218 196 L228 231 L200 210 L172 231 L182 196 L153 175 L190 175 Z"
// //           fill="none"
// //           stroke="#3a1010"
// //           strokeWidth="1"
// //         />
// //         <line x1="200" y1="80" x2="200" y2="450" stroke="#160808" strokeWidth="0.3" />
// //         <line x1="40" y1="265" x2="360" y2="265" stroke="#160808" strokeWidth="0.3" />
// //       </>
// //     ) : (
// //       <>
// //         <circle cx="200" cy="265" r="80" fill="none" stroke="#1e0808" strokeWidth="0.5" />
// //         <path
// //           d="M160 200 Q200 160 240 200 Q260 240 200 290 Q140 240 160 200Z"
// //           fill="none"
// //           stroke="#2a1010"
// //           strokeWidth="0.8"
// //         />
// //         <circle cx="200" cy="265" r="30" fill="none" stroke="#c0392b" strokeWidth="0.4" opacity="0.3" />
// //         <line x1="120" y1="200" x2="280" y2="200" stroke="#160808" strokeWidth="0.3" />
// //         <line x1="120" y1="330" x2="280" y2="330" stroke="#160808" strokeWidth="0.3" />
// //         <circle cx="200" cy="160" r="5" fill="#c0392b" opacity="0.2" />
// //       </>
// //     )}
// //   </svg>
// // );

// // const ArtistCard = ({ artist }) => {
// //   const [hovered, setHovered] = useState(false);

// //   return (
// //     <div
// //       style={{
// //         background: "#0e0808",
// //         border: "1px solid #1e0e0e",
// //         overflow: "hidden",
// //         cursor: "default",
// //         transition: "border-color 0.3s",
// //         borderColor: hovered ? "#3a1010" : "#1e0e0e",
// //       }}
// //       onMouseEnter={() => setHovered(true)}
// //       onMouseLeave={() => setHovered(false)}
// //     >
// //       {/* PHOTO */}
// //       <div
// //         style={{
// //           width: "100%",
// //           aspectRatio: "3/4",
// //           background: "#111",
// //           position: "relative",
// //           overflow: "hidden",
// //           display: "flex",
// //           alignItems: "center",
// //           justifyContent: "center",
// //         }}
// //       >
// //         {artist.photo ? (
// //           <img
// //             src={artist.photo}
// //             alt={artist.name}
// //             style={{
// //               width: "100%",
// //               height: "100%",
// //               objectFit: "cover",
// //               display: "block",
// //               transition: "transform 0.5s ease",
// //               transform: hovered ? "scale(1.05)" : "scale(1)",
// //             }}
// //           />
// //         ) : (
// //           <>
// //             <PhotoPlaceholder id={artist.id} />
// //             <span
// //               style={{
// //                 position: "relative",
// //                 zIndex: 2,
// //                 fontFamily: "'Courier New', monospace",
// //                 fontSize: "9px",
// //                 letterSpacing: "0.2em",
// //                 color: "#2a1010",
// //                 textTransform: "uppercase",
// //               }}
// //             >
// //               Artist Photo
// //             </span>
// //           </>
// //         )}

// //         {/* Gradient overlay */}
// //         <div
// //           style={{
// //             position: "absolute",
// //             bottom: 0,
// //             left: 0,
// //             right: 0,
// //             height: "45%",
// //             background: "linear-gradient(to top, #0a0a0a 0%, transparent 100%)",
// //             zIndex: 3,
// //           }}
// //         />

// //         {/* Number badge */}
// //         <span
// //           style={{
// //             position: "absolute",
// //             top: 16,
// //             left: 16,
// //             fontFamily: "'Courier New', monospace",
// //             fontSize: "9px",
// //             letterSpacing: "0.2em",
// //             color: "rgba(192,57,43,0.5)",
// //             zIndex: 4,
// //           }}
// //         >
// //           {artist.id}
// //         </span>
// //       </div>

// //       {/* INFO */}
// //       <div
// //         style={{
// //           padding: "24px 28px 28px",
// //           borderTop: "1px solid #1e0e0e",
// //         }}
// //       >
// //         {/* Role */}
// //         <p
// //           style={{
// //             fontFamily: "'Courier New', monospace",
// //             fontSize: "9px",
// //             letterSpacing: "0.3em",
// //             textTransform: "uppercase",
// //             color: "#c0392b",
// //             marginBottom: "8px",
// //           }}
// //         >
// //           {artist.role}
// //         </p>

// //         {/* Name */}
// //         <h3
// //           style={{
// //             fontFamily: "Georgia, serif",
// //             fontSize: "22px",
// //             fontWeight: 400,
// //             color: "#f0ebe4",
// //             fontStyle: "italic",
// //             marginBottom: "12px",
// //             lineHeight: 1.2,
// //           }}
// //         >
// //           {artist.name}
// //         </h3>

// //         {/* Divider */}
// //         <div
// //           style={{
// //             width: "32px",
// //             height: "1px",
// //             background: "#c0392b",
// //             marginBottom: "14px",
// //           }}
// //         />

// //         {/* Bio */}
// //         <p
// //           style={{
// //             fontFamily: "'Courier New', monospace",
// //             fontSize: "11px",
// //             lineHeight: 1.85,
// //             color: "#7a5050",
// //             marginBottom: "20px",
// //             letterSpacing: "0.03em",
// //           }}
// //         >
// //           {artist.bio}
// //         </p>

// //         {/* Tags */}
// //         <div
// //           style={{
// //             display: "flex",
// //             flexWrap: "wrap",
// //             gap: "6px",
// //             marginBottom: "24px",
// //           }}
// //         >
// //           {artist.tags.map((tag) => (
// //             <span
// //               key={tag}
// //               style={{
// //                 fontFamily: "'Courier New', monospace",
// //                 fontSize: "8px",
// //                 letterSpacing: "0.18em",
// //                 textTransform: "uppercase",
// //                 color: "#5a3030",
// //                 border: "1px solid #2a0e0e",
// //                 padding: "4px 10px",
// //               }}
// //             >
// //               {tag}
// //             </span>
// //           ))}
// //         </div>

// //         {/* Instagram Button */}
// //         <InstagramButton href={artist.instagram} />
// //       </div>
// //     </div>
// //   );
// // };

// // const InstagramButton = ({ href }) => {
// //   const [hovered, setHovered] = useState(false);
// //   return (
// //     <a
// //       href={href}
// //       target="_blank"
// //       rel="noopener noreferrer"
// //       style={{
// //         display: "inline-flex",
// //         alignItems: "center",
// //         gap: "8px",
// //         fontFamily: "'Courier New', monospace",
// //         fontSize: "9px",
// //         letterSpacing: "0.2em",
// //         textTransform: "uppercase",
// //         color: hovered ? "#0a0a0a" : "#c0392b",
// //         border: "1px solid #c0392b",
// //         padding: "10px 20px",
// //         background: hovered ? "#c0392b" : "transparent",
// //         cursor: "pointer",
// //         textDecoration: "none",
// //         transition: "all 0.2s",
// //       }}
// //       onMouseEnter={() => setHovered(true)}
// //       onMouseLeave={() => setHovered(false)}
// //     >
// //       <svg
// //         width="12"
// //         height="12"
// //         viewBox="0 0 24 24"
// //         fill="none"
// //         stroke="currentColor"
// //         strokeWidth="2"
// //         strokeLinecap="round"
// //         strokeLinejoin="round"
// //       >
// //         <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
// //         <circle cx="12" cy="12" r="4" />
// //         <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
// //       </svg>
// //       Instagram
// //     </a>
// //   );
// // };

// // export function Artists() {
// //   const [isMobile, setIsMobile] = useState(false);

// //   useEffect(() => {
// //     const check = () => setIsMobile(window.innerWidth < 768);
// //     check();
// //     window.addEventListener("resize", check);
// //     return () => window.removeEventListener("resize", check);
// //   }, []);

// //   return (
// //     <section
// //       style={{
// //         background: "#0a0a0a",
// //         padding: isMobile ? "48px 20px" : "64px 40px",
// //         fontFamily: "'Courier New', monospace",
// //       }}
// //     >
// //       {/* Section Label */}
// //       <div
// //         style={{
// //           display: "flex",
// //           alignItems: "center",
// //           gap: "12px",
// //           marginBottom: "12px",
// //         }}
// //       >
// //         <span
// //           style={{
// //             fontSize: "10px",
// //             letterSpacing: "0.3em",
// //             textTransform: "uppercase",
// //             color: "#c0392b",
// //             whiteSpace: "nowrap",
// //           }}
// //         >
// //           N°05 · The Artists
// //         </span>
// //         <div style={{ flex: 1, height: "1px", background: "#2a0e0e" }} />
// //       </div>

// //       {/* Heading */}
// //       <h2
// //         style={{
// //           fontFamily: "Georgia, serif",
// //           fontSize: "38px",
// //           fontWeight: 400,
// //           color: "#f0ebe4",
// //           fontStyle: "italic",
// //           marginBottom: "48px",
// //         }}
// //       >
// //         Meet The <span style={{ color: "#c0392b", fontStyle: "normal" }}>Artists</span>
// //       </h2>

// //       {/* Cards Grid */}
// //       <div
// //         style={{
// //           display: "grid",
// //           gridTemplateColumns: isMobile ? "1fr" : "repeat(2, 1fr)",
// //           gap: "3px",
// //         }}
// //       >
// //         {artists.map((artist) => (
// //           <ArtistCard key={artist.id} artist={artist} />
// //         ))}
// //       </div>
// //     </section>
// //   );
// // };


import { useEffect, useRef } from "react";

export function CursorFollower() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(max-width: 768px)").matches) return;
    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let rx = mx;
    let ry = my;
    let raf = 0;

    const move = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.left = `${mx}px`;
        dotRef.current.style.top = `${my}px`;
      }
    };

    const loop = () => {
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      if (ringRef.current) {
        ringRef.current.style.left = `${rx}px`;
        ringRef.current.style.top = `${ry}px`;
      }
      raf = requestAnimationFrame(loop);
    };

    const expandOn = (el: Element) => {
      if (!(el instanceof HTMLElement)) return;
      const t = el.closest("a,button,input,textarea,select,[data-cursor-hover]");
      if (t) {
        dotRef.current?.classList.add("expand");
        ringRef.current?.classList.add("expand");
      } else {
        dotRef.current?.classList.remove("expand");
        ringRef.current?.classList.remove("expand");
      }
    };

    const onOver = (e: MouseEvent) => {
      if (e.target instanceof Element) expandOn(e.target);
    };

    const onClick = (e: MouseEvent) => {
      const splat = document.createElement("div");
      splat.className = "ink-splat";
      splat.style.left = `${e.clientX}px`;
      splat.style.top = `${e.clientY}px`;
      document.body.appendChild(splat);
      setTimeout(() => splat.remove(), 700);
    };

    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", onOver);
    window.addEventListener("click", onClick);
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", onOver);
      window.removeEventListener("click", onClick);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <div ref={dotRef} className="cursor-dot" aria-hidden />
      <div ref={ringRef} className="cursor-ring" aria-hidden />
    </>
  );
}

import { useEffect, useRef } from "react";

interface Props {
  src: string;
  /** Seconds to autoplay before pausing back to first frame. Default 3. */
  duration?: number;
}

/**
 * On scroll-into-view, plays the video for `duration` seconds (muted, looped),
 * then pauses and resets. Tap/hover to play again on user gesture.
 */
export function AutoplayReel({ src, duration = 3 }: Props) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let timer: ReturnType<typeof setTimeout> | null = null;
    let played = false;

    const play = () => {
      if (played) return;
      played = true;
      el.currentTime = 0;
      el.play().catch(() => {});
      timer = setTimeout(() => {
        el.pause();
        el.currentTime = 0;
      }, duration * 1000);
    };

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) play();
        });
      },
      { threshold: 0.5 }
    );
    io.observe(el);

    const replay = () => {
      played = false;
      if (timer) clearTimeout(timer);
      play();
    };
    el.addEventListener("mouseenter", replay);
    el.addEventListener("click", replay);

    return () => {
      io.disconnect();
      if (timer) clearTimeout(timer);
      el.removeEventListener("mouseenter", replay);
      el.removeEventListener("click", replay);
    };
  }, [duration]);

  return (
    <video
      ref={ref}
      src={src}
      muted
      playsInline
      preload="metadata"
      className="w-full h-full object-cover block"
    />
  );
}

"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import styles from "./EditorialVisuals.module.css";

export function ParallaxCoverImage({ src, placement }: { src: string; placement: string }) {
  const frame = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const layer = frame.current;
    if (!layer) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let pending = 0;

    function update() {
      pending = 0;
      if (!layer || reduced.matches) return;
      const { top, height } = layer.getBoundingClientRect();
      const start = Math.min(window.innerHeight * 0.16, 128);
      const progress = Math.min(1, Math.max(0, (start - top) / (height + start)));
      layer.style.setProperty("--cover-progress", String(progress));
    }

    function schedule() {
      if (!pending && !reduced.matches) pending = window.requestAnimationFrame(update);
    }

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("pageshow", schedule);
    reduced.addEventListener("change", schedule);
    schedule();
    return () => {
      window.cancelAnimationFrame(pending);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("pageshow", schedule);
      reduced.removeEventListener("change", schedule);
    };
  }, []);

  return (
    <div className={styles.coverMotion} ref={frame} data-parallax-cover aria-hidden="true">
      <Image src={src} alt="" fill priority sizes="100vw" className={styles.art} data-image-placement={placement} />
    </div>
  );
}

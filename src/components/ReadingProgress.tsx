"use client";

import { useEffect, useRef } from "react";

export default function ReadingProgress({ direction }: { direction: "rtl" | "ltr" }) {
  const bar = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const update = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollable > 0 ? window.scrollY / scrollable : 0;
      if (bar.current) bar.current.style.transform = `scaleX(${progress})`;
    };
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    update();
    return () => { window.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
  }, []);
  return <div className={`reading-progress ${direction}`} aria-hidden="true"><span ref={bar}/></div>;
}

"use client";

import { useEffect, useState } from "react";

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 700);
    const frame = requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  if (!visible) return null;
  return (
    <button
      type="button"
      className="btn icon-btn to-top"
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0 })}
    >
      ↑
    </button>
  );
}

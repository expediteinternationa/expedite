"use client";

import { useEffect, useState } from "react";

/** Returns the id of the section currently under the sticky header. */
export function useScrollSpy(ids: readonly string[]): string {
  const [active, setActive] = useState("");

  useEffect(() => {
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => !!el);
    if (sections.length === 0) return;
    function onScroll() {
      const y = window.scrollY + 120;
      let current = "";
      for (const s of sections) if (s.offsetTop <= y) current = s.id;
      setActive(current);
    }
    const frame = requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, [ids]);

  return active;
}

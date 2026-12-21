"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Logo from "@/components/Logo";
import MobileMenu from "@/components/MobileMenu";
import ThemeToggle from "@/components/ThemeToggle";
import { useScrollSpy } from "@/lib/use-scroll-spy";

const links = [
  { id: "services", label: "Services" },
  { id: "training", label: "Training" },
  { id: "process", label: "How we work" },
  { id: "faq", label: "FAQ" },
];
const spyIds = ["services", "process", "training", "faq", "contact"] as const;

export default function Header() {
  const [open, setOpen] = useState(false);
  const active = useScrollSpy(spyIds);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header>
      <div className="wrap nav">
        <Logo href="/#home" />
        <nav
          className={open ? "links open" : "links"}
          id="site-links"
          aria-label="Main"
          onClick={(e) => {
            if ((e.target as HTMLElement).closest("a")) setOpen(false);
          }}
        >
          {links.map((l) => (
            <Link
              key={l.id}
              href={`/#${l.id}`}
              className={active === l.id ? "on" : undefined}
              aria-current={active === l.id ? "true" : undefined}
            >
              {l.label}
            </Link>
          ))}
          <Link className="btn" href="/#contact">
            Get a free quote
          </Link>
          <ThemeToggle />
        </nav>
        <MobileMenu open={open} onToggle={() => setOpen((o) => !o)} />
      </div>
      <script async src="https://monitor.expediteintl.in/api/t.js"></script>
    </header>
  );
}

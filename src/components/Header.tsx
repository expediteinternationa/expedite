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

        {/* <Link className="logo" href="/#home">
          <svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true">
            <rect width="34" height="34" rx="9" fill="#0F766E" />
            <path
              d="M9 11h16M9 17h11M9 23h16"
              stroke="#fff"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>
          <span>
            Expedite <b>International India</b>
          </span>
        </Link> */}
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
    </header>
  );
}

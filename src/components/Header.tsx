"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Logo from "@/components/Logo";
import MobileMenu from "@/components/MobileMenu";
import ThemeToggle from "@/components/ThemeToggle";
import { useScrollSpy } from "@/lib/use-scroll-spy";

type NavLink = {
  label: string;
  href: string;
  spyId?: "home" | "services" | "contact";
};

const links: NavLink[] = [
  { label: "Home", href: "/#home", spyId: "home" },
  { label: "Services", href: "/#services", spyId: "services" },
  { label: "Projects", href: "/projects" },
  { label: "Pages", href: "/pages" },
  { label: "Contact", href: "/#contact", spyId: "contact" },
  { label: "Blog", href: "/blog" },
];

const spyIds = ["home", "services", "contact"] as const;

export default function Header() {
  const [open, setOpen] = useState(false);
  const active = useScrollSpy(spyIds);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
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
          onClick={(event) => {
            if ((event.target as HTMLElement).closest("a")) setOpen(false);
          }}
        >
          {links.map((linkItem) => {
            const selected = linkItem.spyId ? active === linkItem.spyId : false;
            return (
              <Link
                key={linkItem.label}
                href={linkItem.href}
                className={selected ? "on" : undefined}
                aria-current={selected ? "page" : undefined}
              >
                {linkItem.label}
              </Link>
            );
          })}
          <ThemeToggle />
        </nav>
        <MobileMenu open={open} onToggle={() => setOpen((state) => !state)} />
      </div>
    </header>
  );
}

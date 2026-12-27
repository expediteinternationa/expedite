"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  useEffect,
  type MouseEvent,
  useState,
  useSyncExternalStore,
} from "react";
import Logo from "@/components/Logo";
import MobileMenu from "@/components/MobileMenu";
import ThemeToggle from "@/components/ThemeToggle";
import { useScrollSpy } from "@/lib/use-scroll-spy";

type NavLink = {
  label: string;
  href: string;
  spyId?: SectionId;
};

type SectionId = "home" | "services" | "process" | "training" | "faq" | "contact";

const links: NavLink[] = [
  { label: "Home", href: "/#home", spyId: "home" },
  { label: "Services", href: "/#services", spyId: "services" },
  { label: "Training", href: "/#training", spyId: "training" },
  { label: "How we work", href: "/#process", spyId: "process" },
  { label: "FAQ", href: "/#faq", spyId: "faq" },
  { label: "Projects", href: "/projects" },
  { label: "Pages", href: "/pages" },
  { label: "Contact", href: "/#contact", spyId: "contact" },
  { label: "Blog", href: "/blog" },
];

const spyIds: readonly SectionId[] = ["home", "services", "process", "training", "faq", "contact"];

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const active = useScrollSpy(spyIds);

  const hash = useSyncExternalStore(
    (onStoreChange) => {
      window.addEventListener("hashchange", onStoreChange);
      window.addEventListener("popstate", onStoreChange);
      return () => {
        window.removeEventListener("hashchange", onStoreChange);
        window.removeEventListener("popstate", onStoreChange);
      };
    },
    () => window.location.hash.replace("#", ""),
    () => "",
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const homeSection = pathname === "/";
  const hashSection = spyIds.find((id) => id === hash);
  const selectedSection = homeSection
    ? hashSection ?? (active || spyIds[0])
    : undefined;

  const isPathSelected = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const navigateToSection = (
    event: MouseEvent<HTMLAnchorElement>,
    sectionId: SectionId,
  ) => {
    if (pathname !== "/") return;
    event.preventDefault();
    const section = document.getElementById(sectionId);
    if (!section) return;
    const y = Math.max(0, section.getBoundingClientRect().top + window.scrollY - 96);
    window.history.replaceState(window.history.state, "", `/#${sectionId}`);
    window.dispatchEvent(new Event("hashchange"));
    window.scrollTo({ top: y, behavior: "smooth" });
    setOpen(false);
  };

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
            const selected = linkItem.spyId
              ? selectedSection === linkItem.spyId
              : isPathSelected(linkItem.href);
            return (
              <Link
                key={linkItem.label}
                href={linkItem.href}
                className={selected ? "on" : undefined}
                aria-current={selected ? "page" : undefined}
                onClick={(event) => {
                  if (linkItem.spyId) navigateToSection(event, linkItem.spyId);
                }}
              >
                {linkItem.label}
              </Link>
            );
          })}
          <Link
            href="/#contact"
            className="btn nav-cta"
            onClick={(event) => navigateToSection(event, "contact")}
          >
            Get a free quote
          </Link>
          <ThemeToggle />
        </nav>
        <MobileMenu open={open} onToggle={() => setOpen((state) => !state)} />
      </div>
    </header>
  );
}

"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";

export type Prefill = { service?: string; message?: string; nonce: number };
type PrefillInput = { service?: string; message?: string };

type EnquiryContextValue = { prefill: Prefill; setPrefill: (p: PrefillInput) => void };

const EnquiryContext = createContext<EnquiryContextValue>({
  prefill: { nonce: 0 },
  setPrefill: () => {},
});

/** Lets any button (services, programs, chatbot) pre-fill the contact form. */
export function EnquiryProvider({ children }: { children: ReactNode }) {
  const [prefill, setState] = useState<Prefill>({ nonce: 0 });
  const setPrefill = useCallback(
    (p: PrefillInput) => setState((old) => ({ ...p, nonce: old.nonce + 1 })),
    [],
  );
  const value = useMemo(() => ({ prefill, setPrefill }), [prefill, setPrefill]);
  return <EnquiryContext.Provider value={value}>{children}</EnquiryContext.Provider>;
}

export function useEnquiry(): EnquiryContextValue {
  return useContext(EnquiryContext);
}

/** Scrolls to the contact form, or opens the home page at the form from other pages. */
export function scrollToContact(): void {
  const el = document.getElementById("contact");
  if (!el) {
    // From pages without the form (privacy, terms) open the home page at the form
    // eslint-disable-next-line @next/next/no-location-assign-relative-destination
    window.location.href = "/#contact";
    return;
  }
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
}

"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { useEnquiry } from "@/lib/enquiry-context";

/** A link to the contact form that also pre-fills the service and message. */
export default function PrefillLink({
  service,
  message,
  className,
  ariaLabel,
  children,
}: {
  service?: string;
  message?: string;
  className?: string;
  ariaLabel?: string;
  children: ReactNode;
}) {
  const { setPrefill } = useEnquiry();
  return (
    <Link href="/#contact" className={className} aria-label={ariaLabel} onClick={() => setPrefill({ service, message })}>
      {children}
    </Link>
  );
}

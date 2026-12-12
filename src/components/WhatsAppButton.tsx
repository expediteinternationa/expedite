import type { ReactNode } from "react";
import { whatsappLink } from "@/content/site";

export default function WhatsAppButton({
  className = "btn ghost",
  text,
  children = "Chat on WhatsApp",
}: {
  className?: string;
  text?: string;
  children?: ReactNode;
}) {
  return (
    <a className={className} href={whatsappLink(text)} target="_blank" rel="noopener noreferrer">
      {children}
      <span className="sr-only"> (opens WhatsApp in a new tab)</span>
    </a>
  );
}

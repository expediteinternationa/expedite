import Link from "next/link";

/** The "Ei" symbol. Colours are fixed on purpose so it looks the same in light and dark themes. */
export function LogoMark({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" aria-hidden="true" focusable="false">
      <rect width="120" height="120" rx="28" fill="#0F766E" />
      <g fill="#FFFFFF">
        <rect x="24" y="30" width="12" height="60" rx="3" />
        <rect x="24" y="30" width="40" height="12" rx="3" />
        <rect x="24" y="54" width="32" height="12" rx="3" />
        <rect x="24" y="78" width="40" height="12" rx="3" />
        <rect x="82" y="52" width="11" height="38" rx="3" />
      </g>
      <circle cx="87.5" cy="37" r="7.5" fill="#5EEAD4" />
    </svg>
  );
}

/** Symbol + name. Pass `href` to make it a link (header), leave it out for the footer. */
export default function Logo({ href, size = 40 }: { href?: string; size?: number }) {
  const inner = (
    <>
      <LogoMark size={size} />
      <span className="logo-text">
        <span className="logo-name">Expedite</span>
        <span className="logo-sub">International India</span>
      </span>
    </>
  );
  return href ? (
    <Link className="logo" href={href}>
      {inner}
    </Link>
  ) : (
    <div className="logo">{inner}</div>
  );
}

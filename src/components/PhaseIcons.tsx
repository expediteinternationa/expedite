import type { SVGProps } from "react";

function baseProps(props?: SVGProps<SVGSVGElement>): SVGProps<SVGSVGElement> {
  return {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
    ...props,
  };
}

export function RocketIcon(props?: SVGProps<SVGSVGElement>) {
  return (
    <svg {...baseProps(props)}>
      <path d="M14 4c3 0 5 2 6 6-4 1-6 3-6 6-3-1-5-3-6-6 1-4 3-6 6-6z" />
      <path d="M5 19l4-1-3-3-1 4z" />
      <path d="M10 14l-2 2" />
    </svg>
  );
}

export function ShieldIcon(props?: SVGProps<SVGSVGElement>) {
  return (
    <svg {...baseProps(props)}>
      <path d="M12 3l7 3v6c0 4.5-2.8 7.7-7 9-4.2-1.3-7-4.5-7-9V6l7-3z" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  );
}

export function ClockIcon(props?: SVGProps<SVGSVGElement>) {
  return (
    <svg {...baseProps(props)}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}

export function LayersIcon(props?: SVGProps<SVGSVGElement>) {
  return (
    <svg {...baseProps(props)}>
      <path d="M12 4l8 4-8 4-8-4 8-4z" />
      <path d="M4 12l8 4 8-4" />
      <path d="M4 16l8 4 8-4" />
    </svg>
  );
}

export function SearchIcon(props?: SVGProps<SVGSVGElement>) {
  return (
    <svg {...baseProps(props)}>
      <circle cx="9.5" cy="9.5" r="4.8" />
      <path d="M13.2 13.2l5.2 5.2" />
      <path d="M13 14l2.2-2.4 2.2 1.4 3.2-4.2" />
    </svg>
  );
}

export function MegaphoneIcon(props?: SVGProps<SVGSVGElement>) {
  return (
    <svg {...baseProps(props)}>
      <path d="M5 6.5h14a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H11l-4.6 3.4.8-3.4H5a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2z" />
      <path d="M12 10.1c.7-1 2.3-1 3 0 .7 1 .3 2.4-1.5 3.8-1.8-1.4-2.2-2.8-1.5-3.8z" />
    </svg>
  );
}

export function AdsIcon(props?: SVGProps<SVGSVGElement>) {
  return (
    <svg {...baseProps(props)}>
      <circle cx="12" cy="12" r="7.8" />
      <circle cx="12" cy="12" r="4.4" />
      <circle cx="12" cy="12" r="1.7" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function MailSparkIcon(props?: SVGProps<SVGSVGElement>) {
  return (
    <svg {...baseProps(props)}>
      <rect x="3" y="6" width="18" height="12" rx="2.4" />
      <path d="M4.6 7.4L12 12.7l7.4-5.3" />
    </svg>
  );
}

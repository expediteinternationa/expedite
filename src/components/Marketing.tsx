import PrefillLink from "@/components/PrefillLink";
import TiltCard from "@/components/TiltCard";
import { marketing } from "@/content/marketing";

const art = [
  <>
    <circle cx="80" cy="48" r="22" fill="none" stroke="#fff" strokeWidth="6" />
    <path d="M96 64l22 22" stroke="#fff" strokeWidth="7" strokeLinecap="round" />
    <path
      d="M130 70l16-16 12 8 22-28"
      fill="none"
      stroke="#fff"
      strokeWidth="4"
      strokeLinecap="round"
    />
  </>,
  <>
    <rect x="60" y="22" width="80" height="56" rx="14" fill="#fff" />
    <path d="M80 78l-8 14 22-14z" fill="#fff" />
    <path d="M100 62C88 54 84 48 84 42a8 8 0 0116-3 8 8 0 0116 3c0 6-4 12-16 20z" fill="#0F766E" />
  </>,
  <>
    <circle cx="100" cy="50" r="36" fill="none" stroke="#fff" strokeOpacity=".5" strokeWidth="5" />
    <circle cx="100" cy="50" r="22" fill="none" stroke="#fff" strokeWidth="5" />
    <circle cx="100" cy="50" r="8" fill="#fff" />
  </>,
  <>
    <rect x="56" y="24" width="88" height="56" rx="10" fill="#fff" />
    <path
      d="M60 30l40 28 40-28"
      fill="none"
      stroke="#0F766E"
      strokeWidth="5"
      strokeLinejoin="round"
    />
  </>,
];

export default function Marketing() {
  return (
    <section id="marketing">
      <div className="head">
        <h2>Digital marketing that gets you found</h2>
        <p>
          A great website or app needs visitors. We help the right customers discover your business
          and come back again.
        </p>
      </div>
      <div className="grid">
        {marketing.map((m, i) => (
          <TiltCard key={m.title}>
            <svg
              viewBox="0 0 200 100"
              style={{ width: "100%", borderRadius: 12 }}
              aria-hidden="true"
            >
              <defs>
                <linearGradient id={`mg${i}`} x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#0F766E" />
                  <stop offset="1" stopColor="#5EEAD4" />
                </linearGradient>
              </defs>
              <rect width="200" height="100" fill={`url(#mg${i})`} />
              {art[i]}
            </svg>
            <h3>{m.title}</h3>
            <p>{m.description}</p>
            <PrefillLink
              className="btn ghost"
              service="Digital Marketing"
              message="I would like to know about Digital Marketing."
            >
              Ask about marketing
            </PrefillLink>
          </TiltCard>
        ))}
      </div>
    </section>
  );
}

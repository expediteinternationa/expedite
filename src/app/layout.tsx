import type { Metadata, Viewport } from "next";
import dynamic from "next/dynamic";
import localFont from "next/font/local";
//import BackToTop from "@/components/BackToTop";
//import ChatWidget from "@/components/ChatWidget";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { site } from "@/content/site";
import { EnquiryProvider } from "@/lib/enquiry-context";
import "./globals.css";
// Lazy loading
const BackToTop = dynamic(() => import("@/components/BackToTop"));
const ChatWidget = dynamic(() => import("@/components/ChatWidget"));

// Fonts are self-hosted (files in ./fonts), so no request goes to Google when a page loads.
const inter = localFont({
  src: "./fonts/inter-latin-wght-normal.woff2",
  variable: "--font-inter",
  weight: "100 900",
  display: "swap",
});
const bricolage = localFont({
  src: "./fonts/bricolage-grotesque-latin-wght-normal.woff2",
  variable: "--font-bricolage",
  weight: "200 800",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name}: websites, apps and training`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: [
    site.name,
    "Web Development Company New Town Kolkata",
    "Software Company in New Town",
    "IT Training Institute New Town Kolkata",
    "Web Development Company Kolkata",
    "Mobile App Development Kolkata",
    "Custom Software Development India",
    "Digital Marketing Agency New Town",
    "IT Training Salt Lake Sector V",
    "Web Development Company Kolkata",
    "Mobile App Development India",
    "Custom Software Development",
    "Digital Marketing Agency",
    "IT Training Kolkata",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: site.name,
    title: site.name,
    description: site.description,
    url: "/",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: site.name,
    description: site.description,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FBF8F2" },
    { media: "(prefers-color-scheme: dark)", color: "#0A1514" },
  ],
};

// Runs before the page paints so a saved theme never flashes the wrong colours.
const themeInit = `try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;

const organization = {
  // "@context": "https://schema.org",
  // "@type": "Organization",
  // name: site.name,
  // url: site.url,
  // description: site.description,
  // email: site.email,
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: site.name,
  url: site.url,
  description: site.description,
  email: site.email,
  address: {
    "@type": "PostalAddress",
    addressLocality: "New Town",
    addressRegion: "West Bengal",
    addressCountry: "IN",
  },
  areaServed: ["New Town", "Kolkata", "Salt Lake", "India"],
};

const analyticsToken = process.env.NEXT_PUBLIC_CF_ANALYTICS_TOKEN;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${bricolage.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }}
        />
      </head>
      <body>
        <EnquiryProvider>
          <a className="skip" href="#home">
            Skip to main content
          </a>
          <Header />
          {children}
          <Footer />
          <BackToTop />
          <ChatWidget />
        </EnquiryProvider>
        {analyticsToken ? (
          <script
            defer
            src="https://static.cloudflareinsights.com/beacon.min.js"
            data-cf-beacon={JSON.stringify({ token: analyticsToken })}
          />
        ) : null}
      </body>
    </html>
  );
}

/** Company facts used across the site. Edit here, not inside components. */
export const site = {
  name: "Expedite International India",
  domain: "expediteintl.in",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.expediteintl.in",
  email: "expediteinternationa@gmail.com",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "919432200828",
  whatsappDisplay: "+91 94322 00828",
  hours: "Monday to Saturday, 10:00 AM to 6:00 PM IST",
  address: "Online only",
  responseTime: "within one working day",
  tagline: "Websites, apps and marketing that bring you more customers.",
  description:
    "Expedite International India builds websites, mobile apps and custom software for businesses, and trains newcomers with certification.",
  whatsappMessage:
    "Hello Expedite International India, I would like to know more about your services.",
} as const;

export function whatsappLink(text: string = site.whatsappMessage): string {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export function mailtoLink(subject?: string, body?: string): string {
  const params = [
    subject ? `subject=${encodeURIComponent(subject)}` : "",
    body ? `body=${encodeURIComponent(body)}` : "",
  ]
    .filter(Boolean)
    .join("&");
  return `mailto:${site.email}${params ? `?${params}` : ""}`;
}

import type { Enquiry } from "./enquiry";

export function base64Utf8(value: string): string {
  const bytes = new TextEncoder().encode(value);
  let binary = "";
  for (let i = 0; i < bytes.length; i += 0x8000) {
    binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  }
  return btoa(binary);
}

export function wrapBase64(value: string): string {
  return value.match(/.{1,76}/g)?.join("\r\n") ?? "";
}

export function headerValue(value: string): string {
  const clean = value.replace(/[\r\n]+/g, " ").trim();
  return /^[\x20-\x7E]*$/.test(clean) ? clean : `=?UTF-8?B?${base64Utf8(clean)}?=`;
}

export function buildEmail(enquiry: Enquiry, from: string, to: string[]): string {
  const body = [
    `Name: ${enquiry.name}`,
    `Email: ${enquiry.email}`,
    `Mobile: ${enquiry.phone}`,
    `Interest: ${enquiry.interest}`,
    "",
    enquiry.message,
  ].join("\r\n");
  const headers = [
    `From: ${from}`,
    `To: ${to.join(", ")}`,
    `Reply-To: ${enquiry.email}`,
    `Subject: ${headerValue(`Enquiry: ${enquiry.interest}`)}`,
    "MIME-Version: 1.0",
    'Content-Type: text/plain; charset="UTF-8"',
    "Content-Transfer-Encoding: base64",
    `Date: ${new Date().toUTCString()}`,
    "",
  ].join("\r\n");

  return `${headers}\r\n${wrapBase64(base64Utf8(body))}`;
}

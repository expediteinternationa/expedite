/**
 * Tiny structured logger for the browser.
 * - Prints only in development (production static pages stay silent).
 * - Never pass names, emails, phone numbers or message text. Those keys are stripped anyway.
 */
type Level = "info" | "warn" | "error";
const BLOCKED = new Set([
  "name",
  "email",
  "phone",
  "message",
  "mobile",
  "password",
  "token",
  "key",
]);

export function log(level: Level, event: string, data: Record<string, unknown> = {}): void {
  if (process.env.NODE_ENV === "production") return;
  const safe = Object.fromEntries(
    Object.entries(data).filter(([k]) => !BLOCKED.has(k.toLowerCase())),
  );
  const line = JSON.stringify({ time: new Date().toISOString(), level, event, ...safe });
  if (level === "error") console.error(line);
  else if (level === "warn") console.warn(line);
  else console.info(line);
}

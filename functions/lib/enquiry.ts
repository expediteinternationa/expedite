export type Enquiry = {
  name: string;
  email: string;
  phone: string;
  interest: string;
  message: string;
};

export type EnquiryResult = { ok: true; value: Enquiry } | { ok: false; error: string };

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function parseEnquiry(body: unknown, allowedInterests: readonly string[]): EnquiryResult {
  if (typeof body !== "object" || body === null) {
    return { ok: false, error: "Invalid request." };
  }

  const record = body as Record<string, unknown>;
  const text = (key: string) => (typeof record[key] === "string" ? record[key].trim() : "");

  if (text("hp")) return { ok: false, error: "Spam detected." };

  const name = text("name");
  const email = text("email").toLowerCase();
  const phone = text("phone");
  const interest = text("interest");
  const message = text("message");

  if (name.length < 1 || name.length > 100) {
    return { ok: false, error: "Enter your name." };
  }
  if (!emailPattern.test(email) || email.length > 254) {
    return { ok: false, error: "Enter a valid email address." };
  }

  const digits = phone.replace(/\D/g, "");
  if (digits.length < 6 || digits.length > 15) {
    return { ok: false, error: "Enter a valid phone number." };
  }
  if (!allowedInterests.includes(interest)) {
    return { ok: false, error: "Choose what you are interested in." };
  }
  if (message.length < 10 || message.length > 5000) {
    return { ok: false, error: "Write a short note about what you need." };
  }

  return {
    ok: true,
    value: { name, email, phone, interest, message },
  };
}

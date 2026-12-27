import { z } from "zod";
import { enquiryOptions } from "@/content/services";

export const countryCodes = [
  { code: "+61", label: "Australia (+61)" },
  { code: "+973", label: "Bahrain (+973)" },
  { code: "+880", label: "Bangladesh (+880)" },
  { code: "+975", label: "Bhutan (+975)" },
  { code: "+33", label: "France (+33)" },
  { code: "+49", label: "Germany (+49)" },
  { code: "+91", label: "India (+91)" },
  { code: "+353", label: "Ireland (+353)" },
  { code: "+39", label: "Italy (+39)" },
  { code: "+81", label: "Japan (+81)" },
  { code: "+965", label: "Kuwait (+965)" },
  { code: "+60", label: "Malaysia (+60)" },
  { code: "+977", label: "Nepal (+977)" },
  { code: "+31", label: "Netherlands (+31)" },
  { code: "+64", label: "New Zealand (+64)" },
  { code: "+968", label: "Oman (+968)" },
  { code: "+974", label: "Qatar (+974)" },
  { code: "+966", label: "Saudi Arabia (+966)" },
  { code: "+65", label: "Singapore (+65)" },
  { code: "+27", label: "South Africa (+27)" },
  { code: "+82", label: "South Korea (+82)" },
  { code: "+34", label: "Spain (+34)" },
  { code: "+94", label: "Sri Lanka (+94)" },
  { code: "+46", label: "Sweden (+46)" },
  { code: "+41", label: "Switzerland (+41)" },
  { code: "+971", label: "UAE (+971)" },
  { code: "+44", label: "United Kingdom (+44)" },
  { code: "+1", label: "USA / Canada (+1)" },
] as const;

export type EnquiryInput = {
  name: string;
  countryCode: string;
  phone: string;
  email: string;
  interest: string;
  message: string;
  /** Honeypot: real visitors never see or fill this field */
  hp: string;
};

export type EnquiryField = "name" | "phone" | "email" | "message" | "interest";
export type EnquiryErrors = Partial<Record<EnquiryField, string>>;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const blockedDomains = new Set([
  // fake or test domain
  "xyz.com",
  "abc.com",
  "test.com",
  "example.com",
  "sample.com",
  "domain.com",
  "email.com",
  "fake.com",
  // disposable or temporary domain
  "mailinator.com",
  "tempmail.com",
  "10minutemail.com",
  "guerrillamail.com",
  "yopmail.com",
  "trashmail.com",
  // (Typos)
  "gmial.com",
  "gmal.com",
  "gamil.com",
  "gnail.com",
  "yaho.com",
  "yahooo.com",
  "hotmal.com",
  "outlok.com",
]);

export const enquirySchema = z
  .object({
    name: z.string().trim().min(1, "Enter your name."),
    countryCode: z.string(),
    phone: z.string().trim(),
    email: z
      .string()
      .trim()
      .toLowerCase()
      .regex(emailPattern, "Enter a valid email address.")
      .refine((val) => {
        const [localPart, domain] = val.split("@");
        if (!localPart || !domain) return false;
        // block fake domain here
        const domainName = domain.split(".")[0];
        if (blockedDomains.has(domain) || localPart === domainName) {
          return false;
        }
        return true;
      }, "Please enter a valid business or personal email address."),
    interest: z
      .string()
      .refine(
        (v) => enquiryOptions.includes(v),
        "Choose what you are interested in.",
      ),
    message: z
      .string()
      .trim()
      .min(10, "Write a short note about what you need."),
    hp: z.string(),
  })
  .superRefine((value, ctx) => {
    if (!value.phone) return;
    const digits = value.phone.replace(/\D/g, "");
    const onlyPhoneChars = /^[\d\s\-()]+$/.test(value.phone);
    const indian = value.countryCode === "+91";
    const valid = indian
      ? /^[6-9]\d{9}$/.test(digits)
      : digits.length >= 6 && digits.length <= 14;
    if (!onlyPhoneChars || !valid) {
      ctx.addIssue({
        code: "custom",
        path: ["phone"],
        message: indian
          ? "Enter a valid 10-digit mobile number."
          : "Enter a valid mobile number.",
      });
    }
  });

export type ValidEnquiry = {
  name: string;
  phone: string;
  email: string;
  interest: string;
  message: string;
};

export function validateEnquiry(
  input: EnquiryInput,
): { ok: true; value: ValidEnquiry } | { ok: false; errors: EnquiryErrors } {
  const result = enquirySchema.safeParse(input);
  if (!result.success) {
    const errors: EnquiryErrors = {};
    for (const issue of result.error.issues) {
      const field = issue.path[0] as EnquiryField;
      if (!errors[field]) errors[field] = issue.message;
    }
    return { ok: false, errors };
  }
  const digits = result.data.phone.replace(/\D/g, "");
  return {
    ok: true,
    value: {
      name: result.data.name,
      // phone: `${result.data.countryCode}${digits}`,
      phone: digits ? `${result.data.countryCode}${digits}` : "",
      email: result.data.email,
      interest: result.data.interest,
      message: result.data.message,
    },
  };
}

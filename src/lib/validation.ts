import { z } from "zod";
import { enquiryOptions } from "@/content/services";

export const countryCodes = [
  { code: "+91", label: "India (+91)" },
  { code: "+1", label: "USA / Canada (+1)" },
  { code: "+44", label: "United Kingdom (+44)" },
  { code: "+971", label: "UAE (+971)" },
  { code: "+65", label: "Singapore (+65)" },
  { code: "+61", label: "Australia (+61)" },
  { code: "+49", label: "Germany (+49)" },
  { code: "+31", label: "Netherlands (+31)" },
  { code: "+880", label: "Bangladesh (+880)" },
  { code: "+977", label: "Nepal (+977)" },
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

export const enquirySchema = z
  .object({
    name: z.string().trim().min(1, "Enter your name."),
    countryCode: z.string(),
    phone: z.string().trim(),
    email: z.string().trim().regex(emailPattern, "Enter a valid email address."),
    interest: z
      .string()
      .refine((v) => enquiryOptions.includes(v), "Choose what you are interested in."),
    message: z.string().trim().min(10, "Write a short note about what you need."),
    hp: z.string(),
  })
  .superRefine((value, ctx) => {
    const digits = value.phone.replace(/\D/g, "");
    const onlyPhoneChars = /^[\d\s\-()]+$/.test(value.phone);
    const indian = value.countryCode === "+91";
    const valid = indian ? /^[6-9]\d{9}$/.test(digits) : digits.length >= 6 && digits.length <= 14;
    if (!onlyPhoneChars || !valid) {
      ctx.addIssue({
        code: "custom",
        path: ["phone"],
        message: indian ? "Enter a valid 10-digit mobile number." : "Enter a valid mobile number.",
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
      phone: `${result.data.countryCode}${digits}`,
      email: result.data.email,
      interest: result.data.interest,
      message: result.data.message,
    },
  };
}

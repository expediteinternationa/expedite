"use client";

import { useRef, useState, type FormEvent } from "react";
import WhatsAppButton from "@/components/WhatsAppButton";
import { enquiryOptions } from "@/content/services";
import { mailtoLink, site } from "@/content/site";
import { useEnquiry } from "@/lib/enquiry-context";
import { log } from "@/lib/logger";
import {
  countryCodes,
  validateEnquiry,
  type EnquiryErrors,
  type EnquiryInput,
  type ValidEnquiry,
} from "@/lib/validation";

type Status = "idle" | "sending" | "sent" | "mailto" | "error";

const formEndpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT ?? "";
const smtpEndpoint =
  process.env.NEXT_PUBLIC_ENQUIRY_ENDPOINT === undefined
    ? "/api/enquiry"
    : process.env.NEXT_PUBLIC_ENQUIRY_ENDPOINT.trim();
const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? "";

function openMailto(value: ValidEnquiry, subject: string): void {
  const body = `${value.message}\n\nName: ${value.name}\nEmail: ${value.email}\nMobile: ${value.phone}`;
  window.location.href = mailtoLink(subject, body);
}

const empty: EnquiryInput = {
  name: "",
  countryCode: "+91",
  phone: "",
  email: "",
  interest: enquiryOptions[0],
  message: "",
  hp: "",
};

const fieldId = {
  name: "enq-name",
  phone: "enq-phone",
  email: "enq-email",
  interest: "enq-interest",
  message: "enq-message",
};

export default function ContactForm() {
  const { prefill } = useEnquiry();
  const [values, setValues] = useState<EnquiryInput>(empty);
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [appliedNonce, setAppliedNonce] = useState(0);
  const formRef = useRef<HTMLFormElement>(null);

  // A service or program button elsewhere on the page pre-fills the form
  if (prefill.nonce !== appliedNonce) {
    setAppliedNonce(prefill.nonce);
    setValues((v) => ({
      ...v,
      interest:
        prefill.service && enquiryOptions.includes(prefill.service)
          ? prefill.service
          : v.interest,
      message: prefill.message ?? v.message,
    }));
    if (status === "sent" || status === "mailto") setStatus("idle");
  }

  const set = <K extends keyof EnquiryInput>(key: K, value: EnquiryInput[K]) =>
    setValues((v) => ({ ...v, [key]: value }));

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (status === "sending") return;

    // Bots fill the hidden field. Pretend it worked and send nothing.
    if (values.hp) {
      setStatus("sent");
      return;
    }

    const result = validateEnquiry(values);
    if (!result.ok) {
      setErrors(result.errors);
      const first = (
        ["name", "phone", "email", "message", "interest"] as const
      ).find((k) => result.errors[k]);
      if (first)
        formRef.current
          ?.querySelector<HTMLElement>(`#${fieldId[first]}`)
          ?.focus();
      log("warn", "enquiry_invalid", { fields: Object.keys(result.errors) });
      return;
    }
    setErrors({});
    const { value } = result;
    const subject = `Enquiry: ${value.interest}`;

    if (smtpEndpoint) {
      setStatus("sending");
      const controller = new AbortController();
      const timer = window.setTimeout(() => controller.abort(), 15000);
      try {
        const res = await fetch(smtpEndpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: value.name,
            email: value.email,
            phone: value.phone,
            interest: value.interest,
            message: value.message,
            hp: values.hp,
            source: "website",
          }),
          signal: controller.signal,
        });
        if (res.status === 404 || res.status === 503) {
          openMailto(value, subject);
          setStatus("mailto");
          return;
        }
        if (!res.ok) throw new Error(`status ${res.status}`);
        log("info", "enquiry_sent", { interest: value.interest });
        setStatus("sent");
        setValues(empty);
        return;
      } catch (err) {
        log("error", "enquiry_failed", {
          reason: err instanceof Error ? err.message : "unknown",
        });
        setStatus("error");
        return;
      } finally {
        window.clearTimeout(timer);
      }
    }

    if (!formEndpoint) {
      openMailto(value, subject);
      setStatus("mailto");
      return;
    }

    setStatus("sending");
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 15000);
    try {
      const res = await fetch(formEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          ...(accessKey
            ? {
                access_key: accessKey,
                from_name: "Expedite website",
                botcheck: "",
              }
            : {}),
          subject,
          name: value.name,
          email: value.email,
          phone: value.phone,
          interest: value.interest,
          message: value.message,
          source: "website",
        }),
        signal: controller.signal,
      });
      if (!res.ok) throw new Error(`status ${res.status}`);
      log("info", "enquiry_sent", { interest: value.interest });
      setStatus("sent");
      setValues(empty);
    } catch (err) {
      log("error", "enquiry_failed", {
        reason: err instanceof Error ? err.message : "unknown",
      });
      setStatus("error");
    } finally {
      window.clearTimeout(timer);
    }
  }

  const showDone = status === "sent" || status === "mailto";
  const describedBy = (field: keyof typeof fieldId) =>
    errors[field] ? `err-${field}` : undefined;

  return (
    <section id="contact">
      <div className="contact">
        <div>
          <h2>Have a project in mind?</h2>
          <p>Tell us what you need. We reply {site.responseTime}.</p>
          <p className="hours">Working hours: {site.hours}.</p>
          <div className="contact-info">
            <p style={{ margin: 0 }}>
              Or write to us at <a href={mailtoLink()}>{site.email}</a>.
            </p>
            <WhatsAppButton />
          </div>
        </div>
        <div>
          {showDone ? (
            <div className="done" role="status">
              {status === "sent" ? (
                <>
                  <p>
                    <b>Thank you.</b> We received your enquiry and will reply{" "}
                    {site.responseTime}.
                  </p>
                  <p>For a quicker chat, message us on WhatsApp.</p>
                </>
              ) : (
                <p>
                  Thanks. Your email app should open with your message ready. If
                  it does not, write to <a href={mailtoLink()}>{site.email}</a>{" "}
                  or use WhatsApp.
                </p>
              )}
              <WhatsAppButton />{" "}
              <button
                type="button"
                className="btn ghost"
                onClick={() => {
                  setStatus("idle");
                  setValues(empty);
                }}
              >
                Send another enquiry
              </button>
            </div>
          ) : (
            <form ref={formRef} onSubmit={onSubmit} noValidate>
              <div className="field">
                <label htmlFor={fieldId.name}>Name</label>
                <input
                  id={fieldId.name}
                  name="name"
                  autoComplete="name"
                  value={values.name}
                  onChange={(e) => set("name", e.target.value)}
                  aria-invalid={!!errors.name}
                  aria-describedby={describedBy("name")}
                />
                <span className="err" id="err-name">
                  {errors.name}
                </span>
              </div>
              <div className="field">
                <label htmlFor={fieldId.phone}>Mobile</label>
                <div className="phone-row">
                  <select
                    aria-label="Country code"
                    name="countryCode"
                    value={values.countryCode}
                    onChange={(e) => set("countryCode", e.target.value)}
                  >
                    {countryCodes.map((c) => (
                      <option key={c.code} value={c.code}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                  <input
                    id={fieldId.phone}
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel-national"
                    value={values.phone}
                    onChange={(e) => set("phone", e.target.value)}
                    aria-invalid={!!errors.phone}
                    aria-describedby={describedBy("phone")}
                  />
                </div>
                <span className="err" id="err-phone">
                  {errors.phone}
                </span>
              </div>

              <div className="field">
                <label htmlFor={fieldId.email}>Email</label>
                <input
                  id={fieldId.email}
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={values.email}
                  onChange={(e) => set("email", e.target.value)}
                  aria-invalid={!!errors.email}
                  aria-describedby={describedBy("email")}
                />
                <span className="err" id="err-email">
                  {errors.email}
                </span>
              </div>
              <div className="field">
                <label htmlFor={fieldId.interest}>I am interested in</label>
                <select
                  id={fieldId.interest}
                  name="interest"
                  value={values.interest}
                  onChange={(e) => set("interest", e.target.value)}
                >
                  {enquiryOptions.map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label htmlFor={fieldId.message}>Message</label>
                <textarea
                  id={fieldId.message}
                  name="message"
                  value={values.message}
                  onChange={(e) => set("message", e.target.value)}
                  aria-invalid={!!errors.message}
                  aria-describedby={describedBy("message")}
                />
                <span className="err" id="err-message">
                  {errors.message}
                </span>
              </div>
              {/* Honeypot: hidden from people, filled in by bots */}
              <div className="hp" aria-hidden="true">
                <label htmlFor="enq-hp">Leave this field empty</label>
                <input
                  id="enq-hp"
                  name="company_website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={values.hp}
                  onChange={(e) => set("hp", e.target.value)}
                />
              </div>
              <p className="consent">
                By sending this form you agree that we use your details to reply
                to you. Read our <a href="/privacy/">Privacy Policy</a>.
              </p>
              <button
                className="btn"
                type="submit"
                disabled={status === "sending"}
              >
                {status === "sending" ? "Sending..." : "Send enquiry"}
              </button>
              {status === "error" && (
                <p className="err-banner" role="alert">
                  Sorry, we could not send your enquiry. Please email{" "}
                  <a
                    href={mailtoLink(
                      `Enquiry: ${values.interest}`,
                      values.message,
                    )}
                  >
                    {site.email}
                  </a>{" "}
                  or use WhatsApp.
                </p>
              )}
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

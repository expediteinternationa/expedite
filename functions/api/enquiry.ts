import { connect } from "cloudflare:sockets";
import { enquiryOptions } from "../../src/content/services";
import { parseEnquiry, type Enquiry } from "../lib/enquiry";
import { buildEmail, base64Utf8 } from "../lib/mail";

type Env = {
  SMTP_HOST: string;
  SMTP_PORT: string;
  SMTP_USER: string;
  SMTP_PASSWORD: string;
  SMTP_FROM: string;
  MAIL_TO: string;
  SMTP_USE_SSL?: string;
  SMTP_STARTTLS?: string;
};

const encoder = new TextEncoder();
const decoder = new TextDecoder();

function flag(value: string | undefined, fallback = false): boolean {
  if (value === undefined) return fallback;
  return ["1", "true", "yes", "on"].includes(value.toLowerCase());
}

class LineReader {
  private buffer = "";
  private readonly reader: ReadableStreamDefaultReader<Uint8Array>;

  constructor(stream: ReadableStream<Uint8Array>) {
    this.reader = stream.getReader();
  }

  async readLine(): Promise<string> {
    while (!this.buffer.includes("\n")) {
      const { done, value } = await this.reader.read();
      if (done) throw new Error("SMTP connection closed.");
      this.buffer += decoder.decode(value, { stream: true });
    }

    const end = this.buffer.indexOf("\n");
    const line = this.buffer.slice(0, end);
    this.buffer = this.buffer.slice(end + 1);
    return line.endsWith("\r") ? line.slice(0, -1) : line;
  }
}

async function readResponse(reader: LineReader, expected: number): Promise<void> {
  let line = await reader.readLine();
  while (line.length > 3 && line[3] === "-") line = await reader.readLine();
  if (Number(line.slice(0, 3)) !== expected) {
    throw new Error(`SMTP ${line}`);
  }
}

async function command(
  writer: WritableStreamDefaultWriter<Uint8Array>,
  reader: LineReader,
  line: string,
  expected: number,
): Promise<void> {
  await writer.write(encoder.encode(`${line}\r\n`));
  await readResponse(reader, expected);
}

async function sendMail(env: Env, enquiry: Enquiry): Promise<void> {
  const port = Number(env.SMTP_PORT || 587);
  const ssl = port === 465 || flag(env.SMTP_USE_SSL, port === 465);
  const starttls = !ssl && (port === 587 || flag(env.SMTP_STARTTLS));
  const recipients = env.MAIL_TO.split(",")
    .map((value) => value.trim())
    .filter(Boolean);
  const password = env.SMTP_PASSWORD.replace(/\s+/g, "");

  let socket = connect(
    { hostname: env.SMTP_HOST, port },
    {
      secureTransport: ssl ? "on" : starttls ? "starttls" : "off",
      allowHalfOpen: false,
    },
  );
  let reader = new LineReader(socket.readable);
  let writer = socket.writable.getWriter();

  try {
    await readResponse(reader, 220);
    await command(writer, reader, `EHLO ${env.SMTP_HOST}`, 250);

    if (starttls) {
      await command(writer, reader, "STARTTLS", 220);
      socket = socket.startTls();
      reader = new LineReader(socket.readable);
      writer = socket.writable.getWriter();
      await command(writer, reader, `EHLO ${env.SMTP_HOST}`, 250);
    }

    const auth = base64Utf8(`\0${env.SMTP_USER}\0${password}`);
    await command(writer, reader, `AUTH PLAIN ${auth}`, 235);
    await command(writer, reader, `MAIL FROM:<${env.SMTP_FROM}>`, 250);

    for (const recipient of recipients) {
      await command(writer, reader, `RCPT TO:<${recipient}>`, 250);
    }

    await command(writer, reader, "DATA", 354);
    await writer.write(
      encoder.encode(`${buildEmail(enquiry, env.SMTP_FROM, recipients)}\r\n.\r\n`),
    );
    await readResponse(reader, 250);
    await command(writer, reader, "QUIT", 221).catch(() => undefined);
  } finally {
    socket.close();
  }
}

function json(payload: unknown, status = 200): Response {
  return Response.json(payload, { status });
}

export async function onRequestPost({
  request,
  env,
}: {
  request: Request;
  env: Env;
}): Promise<Response> {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return json({ ok: false, error: "Invalid JSON." }, 400);
  }

  const parsed = parseEnquiry(body, enquiryOptions);
  if (!parsed.ok) return json({ ok: false, error: parsed.error }, 400);

  const missing = ["SMTP_HOST", "SMTP_USER", "SMTP_PASSWORD", "SMTP_FROM", "MAIL_TO"].filter(
    (key) => !env[key as keyof Env],
  );
  if (missing.length > 0) {
    return json({ ok: false, error: "Email is not configured." }, 503);
  }

  const port = Number(env.SMTP_PORT || 587);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    return json({ ok: false, error: "SMTP port is invalid." }, 500);
  }

  try {
    await sendMail(env, parsed.value);
    return json({ ok: true });
  } catch (error) {
    console.error("enquiry email failed", error instanceof Error ? error.message : "unknown");
    return json({ ok: false, error: "Could not send enquiry." }, 502);
  }
}

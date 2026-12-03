import { NextResponse } from "next/server";
import { Resend } from "resend";

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
  website?: unknown;
  consent?: unknown;
  recaptchaToken?: unknown;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function asTrimmedString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function cleanEnv(value: string | undefined): string {
  if (!value) return "";
  return value.trim().replace(/^["']|["']$/g, "").trim();
}

export async function POST(request: Request) {
  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json({ error: "INVALID_INPUT" }, { status: 400 });
  }

  // Honeypot anti-spam trap
  if (asTrimmedString(body.website)) {
    return NextResponse.json({ ok: true }, { status: 200 });
  }

  const name = asTrimmedString(body.name);
  const email = asTrimmedString(body.email);
  const subject = asTrimmedString(body.subject);
  const message = asTrimmedString(body.message);

  if (
    !name ||
    !email ||
    !subject ||
    !message ||
    name.length > 120 ||
    email.length > 160 ||
    subject.length > 200 ||
    message.length > 5000 ||
    !EMAIL_RE.test(email)
  ) {
    return NextResponse.json({ error: "INVALID_INPUT" }, { status: 400 });
  }

  if (body.consent !== true) {
    return NextResponse.json({ error: "CONSENT_REQUIRED" }, { status: 400 });
  }

  const recaptchaSecret = cleanEnv(process.env.RECAPTCHA_SECRET_KEY);
  if (recaptchaSecret) {
    const recaptchaToken = asTrimmedString(body.recaptchaToken);
    if (!recaptchaToken) {
      return NextResponse.json(
        { error: "RECAPTCHA_REQUIRED" },
        { status: 400 },
      );
    }

    try {
      const verifyResponse = await fetch(
        "https://www.google.com/recaptcha/api/siteverify",
        {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: new URLSearchParams({
            secret: recaptchaSecret,
            response: recaptchaToken,
          }),
        },
      );
      const verifyData = (await verifyResponse.json()) as {
        success?: boolean;
        score?: number;
        action?: string;
      };
      if (
        !verifyData.success ||
        (typeof verifyData.score === "number" && verifyData.score < 0.5) ||
        (verifyData.action && verifyData.action !== "contact")
      ) {
        return NextResponse.json(
          { error: "RECAPTCHA_FAILED" },
          { status: 400 },
        );
      }
    } catch (err) {
      console.error("reCAPTCHA verification failed:", err);
      return NextResponse.json(
        { error: "RECAPTCHA_FAILED" },
        { status: 400 },
      );
    }
  }

  const apiKey = cleanEnv(process.env.RESEND_API_KEY);
  if (!apiKey) {
    return NextResponse.json(
      { error: "EMAIL_NOT_CONFIGURED" },
      { status: 503 },
    );
  }

  const from =
    cleanEnv(process.env.RESEND_FROM_EMAIL) ||
    "Joji Ariki Portfolio <onboarding@resend.dev>";
  const to = cleanEnv(process.env.CONTACT_TO_EMAIL) || "joji.contato@hotmail.com";

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeSubject = escapeHtml(subject);
  const safeMessage = escapeHtml(message).replaceAll("\n", "<br />");

  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; background-color: #0b1120; color: #f3f7ff; border: 1px solid #1b2742; border-radius: 6px;">
      <p style="margin: 0 0 8px; font-size: 12px; letter-spacing: 0.14em; text-transform: uppercase; color: #60a5fa; font-weight: 700;">
        Novo contato via Portfólio
      </p>
      <h2 style="margin: 0 0 20px; font-size: 20px; color: #ffffff;">
        ${safeSubject}
      </h2>
      <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
        <tr>
          <td style="padding: 8px 0; color: #94a3b8; font-size: 13px; width: 90px;">Nome</td>
          <td style="padding: 8px 0; color: #f3f7ff; font-size: 14px;">${safeName}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; color: #94a3b8; font-size: 13px;">E-mail</td>
          <td style="padding: 8px 0; color: #93c5fd; font-size: 14px;">${safeEmail}</td>
        </tr>
      </table>
      <div style="padding: 16px; background-color: #050811; border: 1px solid #1b2742; border-radius: 4px; color: #f3f7ff; font-size: 14px; line-height: 1.6;">
        ${safeMessage}
      </div>
    </div>
  `;

  const text = [
    "Novo contato via Portfólio",
    `Assunto: ${subject}`,
    `Nome: ${name}`,
    `E-mail: ${email}`,
    "",
    message,
  ].join("\n");

  try {
    const resend = new Resend(apiKey);
    const { data, error } = await resend.emails.send({
      from,
      to: [to],
      replyTo: email,
      subject: `[Portfolio] ${subject}`,
      html,
      text,
    });

    if (error) {
      console.error("Resend error:", JSON.stringify(error));
      return NextResponse.json({ error: "SEND_FAILED" }, { status: 502 });
    }

    return NextResponse.json({ ok: true, id: data?.id }, { status: 200 });
  } catch (err) {
    console.error("Resend request failed:", err);
    return NextResponse.json({ error: "SEND_FAILED" }, { status: 502 });
  }
}

import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

type BookingPayload = {
  name: string;
  phone: string;
  room?: string;
  checkIn?: string;
  checkOut?: string;
  message?: string;
  source?: string;
};

export const runtime = "nodejs";

function clean(v: unknown) {
  return typeof v === "string" ? v.trim() : "";
}

function toE164India(raw: string) {
  const digits = raw.replace(/[^\d]/g, "");
  if (digits.startsWith("91") && digits.length >= 12) return "+" + digits;
  if (digits.length === 10) return "+91" + digits;
  return raw;
}

function formatDateInput(value?: string) {
  if (!value) return "-";
  const d = new Date(value + "T00:00:00");
  if (Number.isNaN(d.getTime())) return value;
  return d.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });
}

function buildTeamMessage(p: BookingPayload) {
  const lines = [
    "Penguin Beach Resort — Booking Request",
    "",
    `Name: ${p.name}`,
    `Phone: ${toE164India(p.phone)}`,
    `Room: ${p.room?.trim() ? p.room : "-"}`,
    `Check-in: ${formatDateInput(p.checkIn)}`,
    `Check-out: ${formatDateInput(p.checkOut)}`,
    `Message: ${p.message?.trim() ? p.message : "-"}`,
    p.source ? `Source: ${p.source}` : null
  ].filter(Boolean);

  return lines.join("\n");
}

async function sendTeamEmail(text: string) {
  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT || "587");
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const fromName = process.env.SMTP_FROM_NAME || "Penguin Beach Resort";

  const to = "habile.marketing2000@gmail.com";

  if (!host || !port || !user || !pass) {
    throw new Error(
      "SMTP is not configured. Set SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS in .env.local."
    );
  }

  // SMTP transport for Gmail (App Password recommended).
  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465, // Gmail typically uses 587 with STARTTLS
    auth: { user, pass }
  });

  await transporter.verify();

  await transporter.sendMail({
    from: `"${fromName}" <${user}>`,
    to,
    subject: "Penguin Beach Resort - Booking Request",
    text
  });

  return { sent: true as const, to };
}

export async function POST(req: Request) {
  let json: unknown;
  try {
    json = await req.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON body" },
      { status: 400 }
    );
  }

  const payload = json as Partial<BookingPayload>;
  const name = clean(payload.name);
  const phone = clean(payload.phone);

  if (!name || !phone) {
    return NextResponse.json(
      { ok: false, error: "Name and phone are required" },
      { status: 400 }
    );
  }

  const normalized: BookingPayload = {
    name,
    phone,
    room: clean(payload.room),
    checkIn: clean(payload.checkIn),
    checkOut: clean(payload.checkOut),
    message: clean(payload.message),
    source: clean(payload.source) || "website"
  };

  const text = buildTeamMessage(normalized);

  try {
    const result = await sendTeamEmail(text);
    return NextResponse.json({ ok: true, ...result });
  } catch (e) {
    const msg = e instanceof Error ? e.message : "Unknown error";
    console.error("FULL ERROR:", e);
    return NextResponse.json(
      { ok: false, error: "Failed to notify team", detail: msg },
      { status: 500 }
    );
  }
}


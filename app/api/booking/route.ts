import { mkdir, readFile, writeFile } from "fs/promises";
import path from "path";
import { NextResponse } from "next/server";
import { deliverBookingEmails } from "@/lib/booking-mail";
import { eventTypeValues, type EventType, type Locale } from "@/lib/content";

export const runtime = "nodejs";

type Booking = {
  id: string;
  createdAt: string;
  locale: Locale;
  name: string;
  email: string;
  phone: string;
  eventType: EventType;
  eventDate: string;
  eventTime: string;
  location: string;
  message: string;
};

const hits = new Map<string, number[]>();

function clean(value: unknown, max: number) {
  if (typeof value !== "string") return "";
  return value.replace(/[\u0000-\u001F\u007F]/g, "").trim().slice(0, max);
}

function todayInDamascus() {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Damascus",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((time) => now - time < 10 * 60 * 1000);
  if (recent.length >= 5) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  return false;
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  if (origin && host) {
    try {
      if (new URL(origin).host !== host) {
        return NextResponse.json({ ok: false }, { status: 403 });
      }
    } catch {
      return NextResponse.json({ ok: false }, { status: 403 });
    }
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (limited(ip)) {
    return NextResponse.json({ ok: false }, { status: 429 });
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  if (clean(body.website, 200)) {
    return NextResponse.json({ ok: true });
  }

  const locale: Locale = body.locale === "en" ? "en" : "ar";
  const name = clean(body.name, 120);
  const email = clean(body.email, 160);
  const phone = clean(body.phone, 40);
  const eventType = clean(body.eventType, 40);
  const eventDate = clean(body.eventDate, 10);
  const eventTime = clean(body.eventTime, 8);
  const location = clean(body.location, 160);
  const message = clean(body.message, 2000);

  const valid =
    name.length >= 2 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) &&
    phone.replace(/\D/g, "").length >= 6 &&
    eventTypeValues.includes(eventType as EventType) &&
    /^\d{4}-\d{2}-\d{2}$/.test(eventDate) &&
    eventDate >= todayInDamascus() &&
    /^\d{2}:\d{2}$/.test(eventTime) &&
    location.length >= 2;

  if (!valid) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const booking: Booking = {
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    locale,
    name,
    email,
    phone,
    eventType: eventType as EventType,
    eventDate,
    eventTime,
    location,
    message,
  };

  let saved = false;
  if (!process.env.VERCEL) {
    const directory = path.join(process.cwd(), "data");
    const file = path.join(directory, "bookings.json");
    try {
      await mkdir(directory, { recursive: true });
      let existing: Booking[] = [];
      try {
        existing = JSON.parse(await readFile(file, "utf8")) as Booking[];
        if (!Array.isArray(existing)) existing = [];
      } catch {
        existing = [];
      }
      existing.push(booking);
      await writeFile(file, JSON.stringify(existing, null, 2), "utf8");
      saved = true;
    } catch {
      console.error("Booking could not be saved", booking.id);
    }
  }

  const delivery = await deliverBookingEmails(booking);
  if (!saved && !delivery.anySent) {
    return NextResponse.json({ ok: false }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}

import { Resend } from "resend";
import type { EventType, Locale } from "@/lib/content";

const eventLabels: Record<EventType, { en: string; ar: string }> = {
  birthday: { en: "Birthday", ar: "عيد ميلاد" },
  school: { en: "School Event", ar: "فعالية مدرسية" },
  private: { en: "Private Event", ar: "فعالية خاصة" },
};

export type BookingMail = {
  id: string;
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

const copy = {
  en: {
    customerSubject: (reference: string) => `We received your booking request ${reference}`,
    customerTitle: "We received your booking request",
    customerIntro: (name: string) =>
      `Thank you, ${name}. Your request is in, and the team will contact you within 24 hours.`,
    adminSubject: (name: string) => `New booking request — ${name}`,
    adminTitle: "New booking request",
    adminIntro: "A visitor submitted a booking request on the website.",
    reference: "Reference",
    name: "Name",
    email: "Email",
    phone: "Phone",
    event: "Event type",
    date: "Date",
    time: "Time",
    location: "Location",
    details: "Details",
    language: "Language",
    footer: "Syria Transformers · Damascus",
    empty: "—",
  },
  ar: {
    customerSubject: (reference: string) => `استلمنا طلب الحجز ${reference}`,
    customerTitle: "استلمنا طلب الحجز",
    customerIntro: (name: string) => `شكراً لكم ${name}. وصل طلبكم، وسيتواصل الفريق معكم خلال 24 ساعة.`,
    adminSubject: (name: string) => `طلب حجز جديد — ${name}`,
    adminTitle: "طلب حجز جديد",
    adminIntro: "أرسل زائر طلب حجز عبر الموقع.",
    reference: "المرجع",
    name: "الاسم",
    email: "البريد الإلكتروني",
    phone: "الهاتف",
    event: "نوع الفعالية",
    date: "التاريخ",
    time: "الوقت",
    location: "الموقع",
    details: "التفاصيل",
    language: "اللغة",
    footer: "سوريا ترانسفورمرز · دمشق",
    empty: "—",
  },
} as const;

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function headerSafe(value: string) {
  return value.replace(/[\r\n]+/g, " ").trim();
}

function unwrap(value: string) {
  let current = value.replace(/[\r\n]+/g, " ").replace(/&lt;/gi, "<").replace(/&gt;/gi, ">").trim();
  while (
    (current.startsWith('"') && current.endsWith('"')) ||
    (current.startsWith("'") && current.endsWith("'"))
  ) {
    current = current.slice(1, -1).trim();
  }
  return current;
}

function normalizeFrom(value: string) {
  const from = unwrap(value);
  const formatted = /^(?:[^<>]+<[^<>\s@]+@[^<>\s@]+\.[^<>\s@]+>|[^<>\s@]+@[^<>\s@]+\.[^<>\s@]+)$/;
  if (formatted.test(from)) return from;
  const email = from.match(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/)?.[0];
  if (!email) return "";
  const name = from
    .replace(email, "")
    .replace(/[<>"']/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  return name ? `${name} <${email}>` : email;
}

function normalizeEmail(value: string) {
  const email = unwrap(value).replace(/[<>]/g, "").trim();
  return isEmail(email) ? email : "";
}

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) && !/[\r\n]/.test(value);
}

function safeError(error: unknown) {
  const message =
    error instanceof Error
      ? error.message
      : error && typeof error === "object" && "message" in error && typeof error.message === "string"
        ? error.message
        : "email delivery failed";
  return message.replace(/re_[A-Za-z0-9_]+/g, "re_[redacted]");
}

function rowsFor(booking: BookingMail, locale: Locale, includeEmail: boolean) {
  const text = copy[locale];
  const event = `${eventLabels[booking.eventType].en} / ${eventLabels[booking.eventType].ar}`;
  const rows: Array<[string, string]> = [
    [text.reference, booking.id],
    [text.name, booking.name],
  ];
  if (includeEmail) rows.push([text.email, booking.email]);
  rows.push(
    [text.phone, booking.phone],
    [text.event, event],
    [text.date, booking.eventDate],
    [text.time, booking.eventTime],
    [text.location, booking.location],
    [text.details, booking.message || text.empty],
    [text.language, booking.locale === "en" ? "English" : "العربية"],
  );
  return rows;
}

function textBody(title: string, intro: string, rows: Array<[string, string]>, footer: string) {
  return [title, "", intro, "", ...rows.map(([label, value]) => `${label}: ${value}`), "", footer].join("\n");
}

function htmlBody(locale: Locale, title: string, intro: string, rows: Array<[string, string]>, footer: string) {
  const dir = locale === "ar" ? "rtl" : "ltr";
  const align = locale === "ar" ? "right" : "left";
  const details = rows
    .map(
      ([label, value]) => `
        <tr>
          <td style="padding:10px 8px;border-bottom:1px solid #e6e6e6;font-size:13px;line-height:1.5;color:#5c5c5c;vertical-align:top;width:34%;">${escapeHtml(label)}</td>
          <td style="padding:10px 8px;border-bottom:1px solid #e6e6e6;font-size:15px;line-height:1.5;color:#1a1a1a;vertical-align:top;">${escapeHtml(value)}</td>
        </tr>`,
    )
    .join("");

  return `<!DOCTYPE html>
<html lang="${locale}" dir="${dir}">
  <body style="margin:0;padding:0;background:#f5f5f5;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f5f5f5;padding:24px 12px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:560px;background:#ffffff;border-radius:16px;overflow:hidden;">
            <tr>
              <td style="background:#007a3d;padding:24px 28px;">
                <p style="margin:0;font-family:Arial,Tahoma,sans-serif;font-size:13px;letter-spacing:0.08em;color:#ffffff;">SYRIA TRANSFORMERS</p>
                <h1 style="margin:8px 0 0;font-family:Arial,Tahoma,sans-serif;font-size:24px;line-height:1.3;color:#ffffff;text-align:${align};">${escapeHtml(title)}</h1>
              </td>
            </tr>
            <tr>
              <td style="height:4px;background:#ce1126;font-size:0;line-height:0;">&nbsp;</td>
            </tr>
            <tr>
              <td style="padding:28px;font-family:Arial,Tahoma,sans-serif;text-align:${align};">
                <p style="margin:0 0 20px;font-size:16px;line-height:1.6;color:#1a1a1a;">${escapeHtml(intro)}</p>
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0">${details}</table>
                <p style="margin:24px 0 0;font-size:13px;line-height:1.5;color:#5c5c5c;">${escapeHtml(footer)}</p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

async function sendOne(
  resend: Resend,
  payload: { from: string; to: string; replyTo?: string; subject: string; html: string; text: string },
  idempotencyKey: string,
) {
  const { error } = await resend.emails.send(
    {
      from: payload.from,
      to: payload.to,
      replyTo: payload.replyTo,
      subject: payload.subject,
      html: payload.html,
      text: payload.text,
    },
    { idempotencyKey },
  );
  if (error) {
    console.error("Resend rejected a booking email", safeError(error));
    return false;
  }
  return true;
}

export async function deliverBookingEmails(booking: BookingMail) {
  const apiKey = process.env.RESEND_API_KEY?.trim() ?? "";
  const from = normalizeFrom(process.env.EMAIL_FROM ?? "");
  const admin = normalizeEmail(process.env.ADMIN_EMAIL ?? "");

  if (!apiKey || !from) {
    console.error("Resend is not configured. Set RESEND_API_KEY and EMAIL_FROM.");
    return { anySent: false };
  }

  const resend = new Resend(apiKey);
  const locale = booking.locale;
  const text = copy[locale];
  const customerRows = rowsFor(booking, locale, false);
  const adminText = copy.en;
  const adminRows = rowsFor(booking, "en", true);
  let anySent = false;

  try {
    if (isEmail(admin)) {
      const sent = await sendOne(
        resend,
        {
          from,
          to: admin,
          replyTo: booking.email,
          subject: headerSafe(adminText.adminSubject(booking.name)),
          html: htmlBody("en", adminText.adminTitle, adminText.adminIntro, adminRows, adminText.footer),
          text: textBody(adminText.adminTitle, adminText.adminIntro, adminRows, adminText.footer),
        },
        `${booking.id}:admin`,
      );
      anySent = anySent || sent;
      if (!sent) console.error("Admin booking notification failed", booking.id);
    } else {
      console.error("ADMIN_EMAIL is missing or invalid. The admin notification was skipped.", booking.id);
    }

    const customerSent = await sendOne(
      resend,
      {
        from,
        to: booking.email,
        subject: headerSafe(text.customerSubject(booking.id)),
        html: htmlBody(locale, text.customerTitle, text.customerIntro(booking.name), customerRows, text.footer),
        text: textBody(text.customerTitle, text.customerIntro(booking.name), customerRows, text.footer),
      },
      `${booking.id}:customer`,
    );
    if (!customerSent) console.error("Customer booking confirmation failed", booking.id);
    return { anySent: anySent || customerSent };
  } catch (error) {
    console.error("Booking email delivery failed", booking.id, safeError(error));
    return { anySent };
  }
}

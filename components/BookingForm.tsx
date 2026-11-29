"use client";

import { useMemo, useState } from "react";
import type { FormEvent, ReactNode } from "react";
import {
  eventTypeValues,
  type Dictionary,
  type EventType,
  type Locale,
} from "@/lib/content";

type Errors = Partial<Record<"name" | "email" | "phone" | "eventType" | "date" | "time" | "location" | "form", string>>;

const fieldClass = "field";

function todayInDamascus() {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Damascus",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

function Icon({ children }: { children: ReactNode }) {
  return (
    <span className="pointer-events-none absolute start-4 top-1/2 -translate-y-1/2 text-green" aria-hidden="true">
      {children}
    </span>
  );
}

export function BookingForm({ locale, t }: { locale: Locale; t: Dictionary }) {
  const copy = t.booking;
  const [errors, setErrors] = useState<Errors>({});
  const [pending, setPending] = useState(false);
  const [done, setDone] = useState(false);
  const minDate = useMemo(() => todayInDamascus(), []);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const nextErrors: Errors = {};
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const eventType = String(data.get("eventType") ?? "");
    const eventDate = String(data.get("eventDate") ?? "");
    const eventTime = String(data.get("eventTime") ?? "");
    const location = String(data.get("location") ?? "").trim();

    if (name.length < 2) nextErrors.name = copy.errors.name;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) nextErrors.email = copy.errors.email;
    if (phone.replace(/\D/g, "").length < 6) nextErrors.phone = copy.errors.phone;
    if (!eventTypeValues.includes(eventType as EventType)) nextErrors.eventType = copy.errors.eventType;
    if (!eventDate || eventDate < minDate) nextErrors.date = copy.errors.date;
    if (!eventTime) nextErrors.time = copy.errors.time;
    if (location.length < 2) nextErrors.location = copy.errors.location;

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setPending(true);
    try {
      const response = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          locale,
          website: String(data.get("website") ?? ""),
          name,
          email,
          phone,
          eventType,
          eventDate,
          eventTime,
          location,
          message: String(data.get("message") ?? ""),
        }),
      });
      if (!response.ok) throw new Error("request failed");
      setDone(true);
      form.reset();
    } catch {
      setErrors({ form: copy.errors.generic });
    } finally {
      setPending(false);
    }
  }

  return (
    <section id="book" dir={locale === "en" ? "ltr" : "rtl"} lang={locale === "en" ? "en" : "ar"} className="section relative overflow-hidden bg-elevated">
      <div className="shell max-w-5xl">
        <div className="mx-auto max-w-measure text-center">
          <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-fg">{copy.eyebrow}</p>
          <h2 className="mt-3 text-[29px] font-bold leading-[1.2] text-fg lg:text-4xl">{copy.title}</h2>
          <p className="mt-4 text-base leading-relaxed text-muted lg:text-lg">{copy.intro}</p>
        </div>

        <div className="card mt-8">
          {done ? (
            <div className="py-10 text-center" role="status">
              <p className="text-[22px] font-bold text-fg">{copy.successTitle}</p>
              <p className="mx-auto mt-3 max-w-measure text-muted">{copy.successBody}</p>
              <button type="button" className="btn-primary mt-6" onClick={() => setDone(false)}>
                {copy.another}
              </button>
            </div>
          ) : (
            <form className="space-y-8" onSubmit={onSubmit} noValidate>
              <div className="absolute -left-[10000px] h-0 overflow-hidden" aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
              </div>

              <fieldset className="space-y-4">
                <legend className="text-lg font-semibold text-fg">{copy.personal}</legend>
                <Field label={copy.name} error={errors.name} required>
                  <Icon>
                    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21a8 8 0 0 0-16 0" /><circle cx="12" cy="7" r="4" /></svg>
                  </Icon>
                  <input className={fieldClass} name="name" type="text" required autoComplete="name" placeholder={copy.namePlaceholder} aria-invalid={Boolean(errors.name)} />
                </Field>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label={copy.email} error={errors.email} required>
                    <Icon>
                      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></svg>
                    </Icon>
                    <input className={fieldClass} name="email" type="email" required autoComplete="email" placeholder={copy.emailPlaceholder} aria-invalid={Boolean(errors.email)} />
                  </Field>
                  <Field label={copy.phone} error={errors.phone} required>
                    <Icon>
                      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 3h4l2 5-3 2a12 12 0 0 0 5 5l2-3 5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 4 5a2 2 0 0 1 2-2z" /></svg>
                    </Icon>
                    <input className={fieldClass} name="phone" type="tel" required autoComplete="tel" placeholder={copy.phonePlaceholder} aria-invalid={Boolean(errors.phone)} />
                  </Field>
                </div>
                <Field label={copy.eventType} error={errors.eventType} required>
                  <Icon>
                    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 6h16v12H4z" /><path d="M8 6V4h8v2" /></svg>
                  </Icon>
                  <select className={`${fieldClass} appearance-none`} name="eventType" required defaultValue="" aria-invalid={Boolean(errors.eventType)}>
                    <option value="" disabled>
                      {copy.eventTypePlaceholder}
                    </option>
                    {eventTypeValues.map((value) => (
                      <option key={value} value={value}>
                        {copy.eventTypes[value]}
                      </option>
                    ))}
                  </select>
                </Field>
              </fieldset>

              <fieldset className="space-y-4">
                <legend className="text-lg font-semibold text-fg">{copy.details}</legend>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label={copy.date} error={errors.date} required>
                    <Icon>
                      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M8 3v4M16 3v4M3 10h18" /></svg>
                    </Icon>
                    <input className={fieldClass} name="eventDate" type="date" required min={minDate} aria-invalid={Boolean(errors.date)} />
                  </Field>
                  <Field label={copy.time} error={errors.time} required>
                    <Icon>
                      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="9" /><path d="M12 7v6l4 2" /></svg>
                    </Icon>
                    <input className={fieldClass} name="eventTime" type="time" required aria-invalid={Boolean(errors.time)} />
                  </Field>
                </div>
                <Field label={copy.location} error={errors.location} required>
                  <Icon>
                    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 21s7-6 7-11a7 7 0 1 0-14 0c0 5 7 11 7 11z" /><circle cx="12" cy="10" r="2.5" /></svg>
                  </Icon>
                  <input className={fieldClass} name="location" type="text" required placeholder={copy.locationPlaceholder} aria-invalid={Boolean(errors.location)} />
                </Field>
                <Field label={copy.message}>
                  <Icon>
                    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 5h14v10H8l-3 3z" /></svg>
                  </Icon>
                  <textarea className={`${fieldClass} min-h-32 resize-y py-4`} name="message" rows={4} maxLength={2000} placeholder={copy.messagePlaceholder} />
                </Field>
              </fieldset>

              {errors.form ? (
                <p className="rounded-sm border border-red bg-red/15 px-4 py-3 text-sm text-fg" role="alert">
                  {errors.form}
                </p>
              ) : null}

              <button
                type="submit"
                disabled={pending}
                className="btn-primary w-full disabled:opacity-60 sm:w-auto"
              >
                {pending ? copy.sending : copy.submit}
              </button>
              <p className="text-sm leading-relaxed text-muted">{copy.secure}</p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  error,
  required,
  children,
}: {
  label: string;
  error?: string;
  required?: boolean;
  children: ReactNode;
}) {
  return (
    <label className="block text-start">
      <span className="mb-2 block text-sm font-semibold text-fg">
        {label}
        {required ? <span className="text-red"> *</span> : null}
      </span>
      <span className="relative block">{children}</span>
      {error ? <span className="mt-1 block text-sm text-fg">{error}</span> : null}
    </label>
  );
}

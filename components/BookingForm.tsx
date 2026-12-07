"use client";

import { Calendar, Clock, Mail, MapPin, MessageSquare, Phone, Sparkles, User } from "lucide-react";
import { Children, cloneElement, isValidElement, useId, useMemo, useState } from "react";
import type { FormEvent, ReactElement, ReactNode } from "react";
import { Reveal } from "@/components/Reveal";
import { eventTypeValues, type Dictionary, type EventType, type Locale } from "@/lib/content";

type Errors = Partial<Record<"name" | "email" | "phone" | "eventType" | "date" | "time" | "location" | "form", string>>;

function todayInDamascus() {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Damascus",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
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
    <section id="book" dir={locale === "en" ? "ltr" : "rtl"} lang={locale === "en" ? "en" : "ar"} className="bg-gray-100 py-12 sm:py-16 md:py-24 lg:py-32">
      <div className="shell">
        <Reveal className="mb-8 text-center sm:mb-12">
          <p className="inline-flex items-center gap-2 rounded-full border-2 border-green bg-white px-3 py-2 text-xs font-medium text-night shadow-lg sm:px-4 sm:text-sm">
            <Sparkles className="h-3 w-3 text-green sm:h-4 sm:w-4" aria-hidden="true" />
            {copy.eyebrow}
          </p>
          <h2 className="mx-auto mt-4 max-w-4xl bg-gradient-to-r from-green via-red-accent to-green bg-clip-text px-4 text-3xl font-bold text-transparent sm:text-4xl md:text-5xl lg:text-6xl">
            {copy.title}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl px-4 text-base text-gray-500 sm:text-lg md:text-xl">{copy.intro}</p>
        </Reveal>

        <div className="rounded-2xl border-2 border-green/20 bg-white p-5 shadow-2xl sm:rounded-3xl sm:p-8 md:p-10">
          {done ? (
            <div className="py-10 text-center" role="status">
              <p className="text-2xl font-bold text-night sm:text-3xl">{copy.successTitle}</p>
              <p className="mx-auto mt-3 max-w-2xl text-gray-500">{copy.successBody}</p>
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

              <fieldset className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <legend className="mb-2 text-lg font-bold text-night md:col-span-2">{copy.personal}</legend>
                <Field label={copy.name} error={errors.name} required icon={<User className="h-5 w-5" />}>
                  <input className="field" name="name" type="text" required autoComplete="name" placeholder={copy.namePlaceholder} />
                </Field>
                <Field label={copy.phone} error={errors.phone} required icon={<Phone className="h-5 w-5" />}>
                  <input className="field" name="phone" type="tel" required autoComplete="tel" placeholder={copy.phonePlaceholder} />
                </Field>
                <Field label={copy.email} error={errors.email} required icon={<Mail className="h-5 w-5" />}>
                  <input className="field" name="email" type="email" required autoComplete="email" placeholder={copy.emailPlaceholder} />
                </Field>
                <Field label={copy.eventType} error={errors.eventType} required icon={<Sparkles className="h-5 w-5" />}>
                  <select className="field appearance-none" name="eventType" required defaultValue="">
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

              <fieldset className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <legend className="mb-2 text-lg font-bold text-night md:col-span-2">{copy.details}</legend>
                <Field label={copy.date} error={errors.date} required icon={<Calendar className="h-5 w-5" />}>
                  <input className="field" name="eventDate" type="date" required min={minDate} />
                </Field>
                <Field label={copy.time} error={errors.time} required icon={<Clock className="h-5 w-5" />}>
                  <input className="field" name="eventTime" type="time" required />
                </Field>
                <Field label={copy.location} error={errors.location} required icon={<MapPin className="h-5 w-5" />} className="md:col-span-2">
                  <input className="field" name="location" type="text" required placeholder={copy.locationPlaceholder} />
                </Field>
                <Field label={copy.message} icon={<MessageSquare className="h-5 w-5" />} className="md:col-span-2">
                  <textarea className="field min-h-32 resize-y py-4" name="message" rows={4} maxLength={2000} placeholder={copy.messagePlaceholder} />
                </Field>
              </fieldset>

              {errors.form ? (
                <p className="rounded-xl border-2 border-red-500 bg-red-50 px-4 py-3 text-sm text-red-600" role="alert">
                  {errors.form}
                </p>
              ) : null}

              <div className="flex flex-col gap-4 md:items-end">
                <button type="submit" disabled={pending} className="btn-primary md:ms-auto">
                  {pending ? copy.sending : copy.submit}
                </button>
                <p className="text-sm leading-relaxed text-gray-500 md:text-end">{copy.secure}</p>
              </div>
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
  icon,
  className,
  children,
}: {
  label: string;
  error?: string;
  required?: boolean;
  icon: ReactNode;
  className?: string;
  children: ReactNode;
}) {
  const errorId = useId();
  const described = error ? errorId : undefined;
  const controls = Children.map(children, (child) => {
    if (!isValidElement(child)) return child;
    return cloneElement(child as ReactElement<{ "aria-invalid"?: boolean; "aria-describedby"?: string }>, {
      "aria-invalid": Boolean(error),
      "aria-describedby": described,
    });
  });

  return (
    <label className={`block text-start ${className ?? ""}`}>
      <span className="mb-2 block text-sm font-medium text-night">
        {label}
        {required ? <span className="text-green"> *</span> : null}
      </span>
      <span className="relative block">
        <span className="pointer-events-none absolute start-4 top-1/2 -translate-y-1/2 text-green" aria-hidden="true">
          {icon}
        </span>
        {controls}
      </span>
      {error ? (
        <span id={errorId} className="mt-1 block text-sm text-red-500">
          {error}
        </span>
      ) : null}
    </label>
  );
}

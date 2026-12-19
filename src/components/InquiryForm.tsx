"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { SITE } from "@/lib/site";
import {
  type InquiryErrors,
  type InquiryKind,
  type InquiryPayload,
  validateInquiry,
} from "@/lib/inquiry";

type InquiryFormProps = {
  kind: InquiryKind;
};

const emptyForm = {
  name: "",
  phone: "",
  email: "",
  message: "",
  eventDate: "",
  guestCount: "",
  occasion: "",
  notes: "",
  company: "",
};

export function InquiryForm({ kind }: InquiryFormProps) {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState<InquiryErrors>({});
  const [status, setStatus] = useState<"idle" | "success">("idle");
  const confirmationRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (status !== "success") return;
    confirmationRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    confirmationRef.current?.focus();
  }, [status]);

  function update(field: keyof typeof emptyForm, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const payload: InquiryPayload = { kind, ...form };
    const clientResult = validateInquiry(payload);
    if (!clientResult.ok) {
      setErrors(clientResult.errors);
      setStatus("idle");
      return;
    }

    // Static GitHub Pages demo: no server endpoint exists.
    // The inquiry is validated and confirmed entirely in the browser
    // and is never transmitted or stored anywhere.
    setErrors({});
    setStatus("success");
    setForm(emptyForm);
  }

  if (status === "success") {
    return (
      <div
        ref={confirmationRef}
        tabIndex={-1}
        className="scroll-mt-28 rounded-3xl bg-leaf/10 p-6 outline-none"
      >
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-leaf">
          Inquiry received
        </p>
        <h3 className="mt-2 font-serif text-3xl">Thank you</h3>
        <p className="mt-3 text-sm leading-6 text-espresso-soft">
          Your {kind === "custom-cake" ? "cake & catering inquiry" : "message"} passed
          validation and this confirmation was generated in your browser.
        </p>
        <p className="mt-3 rounded-2xl bg-white/70 px-4 py-3 text-sm leading-6 text-espresso-soft">
          <strong>Demo notice:</strong> Inquiries in this independent demonstration
          concept are simulated locally. Nothing was sent, stored, or delivered to
          Gostoso Bakery. To reach the bakery, please call{" "}
          <a className="font-semibold underline" href={`tel:${SITE.phoneTel}`}>
            {SITE.phoneDisplay}
          </a>
          .
        </p>
        <button
          type="button"
          className="tap-target mt-5 rounded-full bg-espresso px-5 text-sm font-semibold text-cream"
          onClick={() => {
            setStatus("idle");
          }}
        >
          Send another inquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4" noValidate>
      <input
        type="text"
        name="company"
        value={form.company}
        onChange={(event) => update("company", event.target.value)}
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />

      <Field
        label="Name"
        value={form.name}
        error={errors.name}
        onChange={(value) => update("name", value)}
        autoComplete="name"
      />
      <Field
        label="Phone"
        value={form.phone}
        error={errors.phone}
        onChange={(value) => update("phone", value)}
        autoComplete="tel"
        inputMode="tel"
      />
      <Field
        label="Email"
        type="email"
        value={form.email}
        error={errors.email}
        onChange={(value) => update("email", value)}
        autoComplete="email"
      />

      {kind === "custom-cake" ? (
        <>
          <Field
            label="Event Date"
            type="date"
            value={form.eventDate}
            error={errors.eventDate}
            onChange={(value) => update("eventDate", value)}
          />
          <Field
            label="Guest Count"
            type="number"
            value={form.guestCount}
            error={errors.guestCount}
            onChange={(value) => update("guestCount", value)}
            inputMode="numeric"
          />
          <Field
            label="Occasion / Type"
            value={form.occasion}
            error={errors.occasion}
            onChange={(value) => update("occasion", value)}
            placeholder="Wedding, birthday, pastry tray..."
          />
          <Area
            label="Flavor / Theme Notes"
            value={form.notes}
            error={errors.notes}
            onChange={(value) => update("notes", value)}
          />
        </>
      ) : (
        <Area
          label="Message / Service Needed"
          value={form.message}
          error={errors.message}
          onChange={(value) => update("message", value)}
        />
      )}

      <button
        type="submit"
        className="tap-target rounded-full bg-amber px-5 text-sm font-semibold text-espresso"
      >
        {kind === "custom-cake" ? "Send cake & catering inquiry" : "Send message"}
      </button>
      <p className="text-xs leading-5 text-espresso-soft">
        Demonstration form only. Submissions are validated and confirmed locally in
        your browser and are not delivered to Gostoso Bakery.
      </p>
    </form>
  );
}

function Field({
  label,
  value,
  onChange,
  error,
  type = "text",
  autoComplete,
  inputMode,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  type?: string;
  autoComplete?: string;
  inputMode?: "tel" | "numeric" | "email";
  placeholder?: string;
}) {
  const id = label.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  return (
    <label className="block" htmlFor={id}>
      <span className="mb-2 block text-sm font-medium">{label}</span>
      <input
        id={id}
        type={type}
        value={value}
        autoComplete={autoComplete}
        inputMode={inputMode}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
        aria-invalid={Boolean(error)}
        className={`tap-target w-full rounded-2xl border bg-white px-4 text-base outline-none ring-amber focus:ring-2 ${
          error ? "border-error" : "border-espresso/15"
        }`}
      />
      {error ? <span className="mt-1 block text-sm text-error">{error}</span> : null}
    </label>
  );
}

function Area({
  label,
  value,
  onChange,
  error,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
}) {
  const id = label.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  return (
    <label className="block" htmlFor={id}>
      <span className="mb-2 block text-sm font-medium">{label}</span>
      <textarea
        id={id}
        value={value}
        rows={5}
        onChange={(event) => onChange(event.target.value)}
        aria-invalid={Boolean(error)}
        className={`w-full rounded-2xl border bg-white px-4 py-3 text-base outline-none ring-amber focus:ring-2 ${
          error ? "border-error" : "border-espresso/15"
        }`}
      />
      {error ? <span className="mt-1 block text-sm text-error">{error}</span> : null}
    </label>
  );
}

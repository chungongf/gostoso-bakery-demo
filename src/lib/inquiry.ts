export type InquiryKind = "contact" | "custom-cake";

export type InquiryPayload = {
  kind: InquiryKind;
  name: string;
  phone: string;
  email: string;
  message?: string;
  eventDate?: string;
  guestCount?: string;
  occasion?: string;
  notes?: string;
  company?: string;
};

export type InquiryErrors = Partial<Record<keyof InquiryPayload, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function digitsOnly(value: string) {
  return value.replace(/\D/g, "");
}

function requiredText(value: string | undefined, min: number, max: number) {
  const trimmed = (value ?? "").trim();
  if (trimmed.length < min) return `Please enter at least ${min} characters.`;
  if (trimmed.length > max) return `Please keep this under ${max} characters.`;
  return null;
}

export function validateInquiry(input: Partial<InquiryPayload>): {
  ok: boolean;
  errors: InquiryErrors;
  data?: InquiryPayload;
} {
  const errors: InquiryErrors = {};
  const kind: InquiryKind =
    input.kind === "custom-cake" ? "custom-cake" : "contact";

  if (input.company && input.company.trim()) {
    return { ok: false, errors: { company: "Unable to submit this form." } };
  }

  const nameError = requiredText(input.name, 2, 80);
  if (nameError) errors.name = nameError;

  const phoneDigits = digitsOnly(input.phone ?? "");
  if (phoneDigits.length < 10 || phoneDigits.length > 15) {
    errors.phone = "Please enter a valid phone number.";
  }

  const email = (input.email ?? "").trim();
  if (!EMAIL_RE.test(email) || email.length > 120) {
    errors.email = "Please enter a valid email address.";
  }

  if (kind === "contact") {
    const messageError = requiredText(input.message, 10, 2000);
    if (messageError) errors.message = messageError;
  } else {
    const eventDate = (input.eventDate ?? "").trim();
    if (!/^\d{4}-\d{2}-\d{2}$/.test(eventDate)) {
      errors.eventDate = "Please choose an event date.";
    } else {
      const parsed = new Date(`${eventDate}T00:00:00`);
      if (Number.isNaN(parsed.getTime())) {
        errors.eventDate = "Please choose a valid event date.";
      }
    }

    const guestCount = Number(input.guestCount);
    if (!Number.isInteger(guestCount) || guestCount < 1 || guestCount > 500) {
      errors.guestCount = "Please enter a guest count between 1 and 500.";
    }

    const occasionError = requiredText(input.occasion, 2, 80);
    if (occasionError) errors.occasion = occasionError;

    const notesError = requiredText(input.notes, 8, 2000);
    if (notesError) errors.notes = notesError;
  }

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    errors: {},
    data: {
      kind,
      name: (input.name ?? "").trim(),
      phone: (input.phone ?? "").trim(),
      email,
      message: input.message?.trim(),
      eventDate: input.eventDate?.trim(),
      guestCount: input.guestCount?.trim(),
      occasion: input.occasion?.trim(),
      notes: input.notes?.trim(),
    },
  };
}

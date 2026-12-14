"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, CheckCircle2, ChevronDown, Loader2, TriangleAlert } from "lucide-react";
import { budgetOptions, serviceOptions, validateContact, type FieldErrors } from "@/lib/contact";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";

type Status = "idle" | "submitting" | "success" | "error";

const SOLUTION_TO_SERVICE: Record<string, string> = {
  "hrms-payroll": "hrms-payroll",
  "production-inventory": "erp-systems",
  "field-app": "mobile-apps",
  fleet: "erp-systems",
  approvals: "erp-systems",
};

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [serverMessage, setServerMessage] = useState("");
  const startedAt = useRef(0);
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  // Pre-select a service from ?service= or ?solution= (read on the client so the form stays static).
  useEffect(() => {
    startedAt.current = Date.now();
    const params = new URLSearchParams(window.location.search);
    const fromService = params.get("service") ?? "";
    const fromSolution = SOLUTION_TO_SERVICE[params.get("solution") ?? ""] ?? "";
    const pick = [fromService, fromSolution].find((v) => serviceOptions.some((o) => o.value === v));
    const select = formRef.current?.elements.namedItem("service");
    if (pick && select instanceof HTMLSelectElement) select.value = pick;
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const raw = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;
    const { errors: clientErrors } = validateContact(raw);
    setErrors(clientErrors);
    if (Object.keys(clientErrors).length) {
      const first = Object.keys(clientErrors)[0];
      (form.elements.namedItem(first) as HTMLElement | null)?.focus();
      return;
    }

    setStatus("submitting");
    setServerMessage("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...raw, startedAt: startedAt.current }),
      });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; fields?: FieldErrors };
      if (res.ok && json.ok) {
        setStatus("success");
        form.reset();
      } else {
        if (json.fields) setErrors(json.fields);
        setStatus("error");
        setServerMessage(
          json.error === "rate_limited"
            ? "Too many messages from this connection. Please wait a few minutes, or call us."
            : json.error === "validation"
              ? "Please check the highlighted fields."
              : json.error === "not_configured"
                ? `Online submission isn't available right now. Please call us on ${site.phone.display}.`
                : `We couldn't send your message. Please try again or call us on ${site.phone.display}.`,
        );
      }
    } catch {
      setStatus("error");
      setServerMessage(`Network error. Please check your connection, or call us on ${site.phone.display}.`);
    }
    requestAnimationFrame(() => statusRef.current?.focus());
  }

  if (status === "success") {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="rounded-2xl border border-line bg-surface p-8 outline-none md:p-10">
        <CheckCircle2 aria-hidden className="size-10 text-ok" />
        <h2 className="mt-5 text-h3 font-semibold">Thank you. Your message has been sent.</h2>
        <p className="mt-3 text-muted">
          An engineer will read your requirements and reply by email, usually within one business day. If it is urgent,
          call us on{" "}
          <a href={site.phone.href} className="link-u text-ink">
            {site.phone.display}
          </a>
          .
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-8 inline-flex min-h-11 items-center gap-2 rounded-full border border-ink/15 px-5 font-medium hover:border-ink/40"
        >
          Send another message
        </button>
      </div>
    );
  }

  const submitting = status === "submitting";

  return (
    <form ref={formRef} noValidate onSubmit={onSubmit} className="relative rounded-2xl border border-line bg-surface p-6 md:p-10" aria-describedby="form-note">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Your name" name="name" autoComplete="name" required error={errors.name} />
        <Field label="Company" name="company" autoComplete="organization" error={errors.company} optional />
        <Field label="Work email" name="email" type="email" autoComplete="email" required error={errors.email} />
        <Field label="Phone" name="phone" type="tel" autoComplete="tel" error={errors.phone} optional />

        <SelectField
          label="Service you're interested in"
          name="service"
          required
          error={errors.service}
          options={[{ value: "", label: "Select a service" }, ...serviceOptions]}
        />
        <SelectField label="Project budget" name="budget" optional error={errors.budget} options={budgetOptions} />

        <div className="sm:col-span-2">
          <label htmlFor="message" className="mb-2 block text-[0.92rem] font-medium">
            Project description <span className="text-brand">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            rows={7}
            required
            maxLength={5000}
            aria-invalid={!!errors.message}
            aria-describedby={cn("message-hint", errors.message && "message-error")}
            placeholder="What does your business need? Current systems, number of users or units, the processes involved, deadlines…"
            className={inputClass(!!errors.message)}
          />
          <p id="message-hint" className="mt-1.5 text-[0.82rem] text-subtle">
            Complex requirements are welcome. The more context, the better our first reply.
          </p>
          {errors.message && <ErrorText id="message-error">{errors.message}</ErrorText>}
        </div>
      </div>

      {/* Honeypot: hidden from people and assistive tech */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {status === "error" && serverMessage && (
        <div
          ref={statusRef}
          tabIndex={-1}
          role="alert"
          className="mt-6 flex gap-3 rounded-xl border border-brand/30 bg-brand-50 p-4 text-[0.95rem] text-brand-700 outline-none"
        >
          <TriangleAlert aria-hidden className="mt-0.5 size-5 shrink-0" />
          <p>{serverMessage}</p>
        </div>
      )}

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p id="form-note" className="text-[0.82rem] text-subtle">
          We use your details only to reply to this enquiry. See our{" "}
          <a href="/privacy" className="link-u text-muted">
            privacy policy
          </a>
          .
        </p>
        <button
          type="submit"
          disabled={submitting}
          className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-brand px-6 font-medium text-white transition-colors hover:bg-brand-600 disabled:cursor-wait disabled:opacity-70"
        >
          {submitting ? (
            <>
              <Loader2 aria-hidden className="size-4 animate-spin" /> Sending…
            </>
          ) : (
            <>
              Send project details
              <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}

function inputClass(invalid: boolean) {
  return cn(
    "w-full rounded-xl border bg-paper/60 px-4 py-3 text-[0.98rem] text-ink transition-colors placeholder:text-subtle focus:bg-surface focus:outline-none focus:ring-2 focus:ring-brand/30",
    invalid ? "border-brand" : "border-line hover:border-ink/25 focus:border-brand",
  );
}

function ErrorText({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <p id={id} className="mt-1.5 text-[0.85rem] text-brand-700">
      {children}
    </p>
  );
}

function FieldLabel({ htmlFor, label, required, optional }: { htmlFor: string; label: string; required?: boolean; optional?: boolean }) {
  return (
    <label htmlFor={htmlFor} className="mb-2 block text-[0.92rem] font-medium">
      {label} {required && <span className="text-brand">*</span>}
      {optional && <span className="font-normal text-subtle">(optional)</span>}
    </label>
  );
}

function Field({
  label,
  name,
  type = "text",
  autoComplete,
  required,
  optional,
  error,
}: {
  label: string;
  name: string;
  type?: string;
  autoComplete?: string;
  required?: boolean;
  optional?: boolean;
  error?: string;
}) {
  return (
    <div>
      <FieldLabel htmlFor={name} label={label} required={required} optional={optional} />
      <input
        id={name}
        name={name}
        type={type}
        autoComplete={autoComplete}
        required={required}
        aria-invalid={!!error}
        aria-describedby={error ? `${name}-error` : undefined}
        className={inputClass(!!error)}
      />
      {error && <ErrorText id={`${name}-error`}>{error}</ErrorText>}
    </div>
  );
}

function SelectField({
  label,
  name,
  options,
  required,
  optional,
  error,
}: {
  label: string;
  name: string;
  options: readonly { value: string; label: string }[];
  required?: boolean;
  optional?: boolean;
  error?: string;
}) {
  return (
    <div>
      <FieldLabel htmlFor={name} label={label} required={required} optional={optional} />
      <div className="relative">
      <select
        id={name}
        name={name}
        required={required}
        aria-invalid={!!error}
        aria-describedby={error ? `${name}-error` : undefined}
        defaultValue={options[0]?.value}
        className={cn(inputClass(!!error), "appearance-none pr-10")}
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
        <ChevronDown aria-hidden className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-muted" />
      </div>
      {error && <ErrorText id={`${name}-error`}>{error}</ErrorText>}
    </div>
  );
}

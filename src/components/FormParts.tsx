"use client";
import { IconAlert, IconCheck } from "./Icons";
import AppLink from "./AppLink";
import { href } from "@/lib/paths";
import { site, telHref, whatsappHref } from "@/content/site";
import type { SubmitResult } from "@/lib/forms";

export type Errors = Record<string, string | undefined>;

export function FieldError({ id, msg }: { id: string; msg?: string }) {
  if (!msg) return null;
  return <p id={`${id}-error`} className="field-error"><IconAlert className="mt-0.5 flex-none" />{msg}</p>;
}

export function fieldProps(id: string, errors: Errors) {
  return {
    id, name: id,
    "aria-invalid": errors[id] ? (true as const) : undefined,
    "aria-describedby": errors[id] ? `${id}-error` : undefined,
  };
}

export function Req() { return <span aria-hidden className="text-silver"> *</span>; }

export function ErrorSummary({ errors, labels }: { errors: Errors; labels: Record<string, string> }) {
  const list = Object.entries(errors).filter(([, v]) => v);
  if (!list.length) return null;
  return (
    <div role="alert" tabIndex={-1} id="form-errors" className="border-2 border-white p-5">
      <p className="font-semibold">Please check {list.length === 1 ? "one detail" : `${list.length} details`}:</p>
      <ul className="mt-3 space-y-1 text-sm">
        {list.map(([k, v]) => (
          <li key={k}><a href={`#${k}`} onClick={(e) => { e.preventDefault(); document.getElementById(k)?.focus(); }} className="link-cx">{labels[k] ?? k}: {v}</a></li>
        ))}
      </ul>
    </div>
  );
}

export function SubmitOutcome({ result, name, mailto, onReset, what }: { result: SubmitResult; name: string; mailto: string | null; onReset: () => void; what: string }) {
  const c = site.contact;
  return (
    <div role="status" className="border border-charcoal p-8 md:p-12 page-enter">
      {result.status === "sent" && (
        <>
          <IconCheck size={32} />
          <h2 className="t-h1 mt-6">Thank you{name ? `, ${name.split(" ")[0]}` : ""}.</h2>
          <p className="t-body mt-4 text-silver">Your {what} has reached our team. We will reply using the contact details you gave us.</p>
        </>
      )}
      {result.status === "not-connected" && (
        <>
          <IconAlert size={28} />
          <h2 className="t-h1 mt-6">Your {what} has not been sent yet.</h2>
          <p className="t-body mt-4 text-silver">
            Your details passed every check, but this website preview is not yet connected to Cinexphere&apos;s inbox, so nothing was delivered.
            {mailto ? " You can send the same details by email instead." : " Please contact our team directly once their contact details are published."}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            {mailto && <a href={mailto} className="btn btn-primary">Send by email</a>}
            {c.phone && <a href={telHref(c.phone)} className="btn btn-secondary">Call {c.phone}</a>}
            {c.whatsapp && <a href={whatsappHref(c.whatsapp)} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">WhatsApp us</a>}
          </div>
        </>
      )}
      {result.status === "error" && (
        <>
          <IconAlert size={28} />
          <h2 className="t-h1 mt-6">Something went wrong.</h2>
          <p className="t-body mt-4 text-silver">{result.message} Your details are still in the form.</p>
        </>
      )}
      <div className="mt-10 flex flex-wrap gap-6">
        <button type="button" onClick={onReset} className="link-cx">{result.status === "error" ? "Back to the form" : "Start a new message"}</button>
        <AppLink href={href("/")} className="link-cx">Return home</AppLink>
      </div>
    </div>
  );
}

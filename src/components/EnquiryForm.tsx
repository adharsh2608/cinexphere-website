"use client";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { services } from "@/content/services";
import { getProduct, productTitle } from "@/content/products";
import { submitForm, emailRe, phoneRe, mailtoFor, type SubmitResult } from "@/lib/forms";
import { ErrorSummary, FieldError, Req, SubmitOutcome, fieldProps, type Errors } from "./FormParts";

const topics = [...services.map((s) => s.name), "A product enquiry", "A listening session", "Feedback on our service", "Something else"];
const empty = { name: "", email: "", phone: "", topic: "", product: "", message: "", contact: "Email", consent: "" };
const labels: Record<string, string> = { name: "Full name", email: "Email", phone: "Phone", topic: "Enquiry about", message: "Message", consent: "Consent" };

export default function EnquiryForm() {
  const sp = useSearchParams();
  const [v, setV] = useState(() => {
    const p = sp.get("product") ? getProduct(sp.get("product")!) : undefined;
    const topic = sp.get("topic");
    return {
      ...empty,
      ...(p ? { product: productTitle(p) + (p.placeholder ? " (placeholder listing)" : ""), topic: "A product enquiry" } : {}),
      ...(topic && topics.includes(topic) ? { topic } : {}),
    };
  });
  const [errors, setErrors] = useState<Errors>({});
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<SubmitResult | null>(null);


  const set = (k: keyof typeof empty) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const val = e.target.type === "checkbox" ? ((e.target as HTMLInputElement).checked ? "yes" : "") : e.target.value;
    setV((x) => ({ ...x, [k]: val }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  function validate(): Errors {
    const e: Errors = {};
    if (v.name.trim().length < 2) e.name = "Enter your name.";
    if (!emailRe.test(v.email.trim())) e.email = "Enter an email address like name@example.com.";
    if (v.phone.trim() && !phoneRe.test(v.phone.trim())) e.phone = "Enter a phone number using digits, spaces, + or -.";
    if ((v.contact === "Phone" || v.contact === "WhatsApp") && !v.phone.trim()) e.phone = `Add a phone number so we can reach you by ${v.contact}.`;
    if (!v.topic) e.topic = "Choose what your enquiry is about.";
    if (v.message.trim().length < 10) e.message = "Tell us a little more (at least 10 characters).";
    if (!v.consent) e.consent = "Please agree so we can reply to you.";
    return e;
  }

  async function onSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.values(e).some(Boolean)) { setTimeout(() => document.getElementById("form-errors")?.focus(), 0); return; }
    setBusy(true);
    const data = { Name: v.name, Email: v.email, Phone: v.phone, "Enquiry about": v.topic, Product: v.product, Message: v.message, "Preferred contact": v.contact };
    setResult(await submitForm("enquiry", data));
    setBusy(false);
  }

  if (result) {
    const data = { Name: v.name, Email: v.email, Phone: v.phone, "Enquiry about": v.topic, Product: v.product, Message: v.message };
    return <SubmitOutcome result={result} name={v.name} what="enquiry" mailto={mailtoFor(`Enquiry: ${v.topic}`, data)}
      onReset={() => { if (result.status !== "error") setV(empty); setResult(null); }} />;
  }

  return (
    <form noValidate onSubmit={onSubmit} className="space-y-7" aria-describedby="enquiry-note">
      <ErrorSummary errors={errors} labels={labels} />
      <p id="enquiry-note" className="t-caption">Fields marked * are required.</p>
      <div className="grid gap-7 md:grid-cols-2">
        <div>
          <label htmlFor="name" className="field-label">Full name<Req /></label>
          <input {...fieldProps("name", errors)} className="field" autoComplete="name" value={v.name} onChange={set("name")} />
          <FieldError id="name" msg={errors.name} />
        </div>
        <div>
          <label htmlFor="email" className="field-label">Email<Req /></label>
          <input {...fieldProps("email", errors)} type="email" className="field" autoComplete="email" inputMode="email" value={v.email} onChange={set("email")} />
          <FieldError id="email" msg={errors.email} />
        </div>
        <div>
          <label htmlFor="phone" className="field-label">Phone</label>
          <input {...fieldProps("phone", errors)} type="tel" className="field" autoComplete="tel" inputMode="tel" value={v.phone} onChange={set("phone")} />
          <FieldError id="phone" msg={errors.phone} />
        </div>
        <div>
          <label htmlFor="topic" className="field-label">Enquiry about<Req /></label>
          <select {...fieldProps("topic", errors)} className="field" value={v.topic} onChange={set("topic")}>
            <option value="">Choose one</option>
            {topics.map((t) => <option key={t}>{t}</option>)}
          </select>
          <FieldError id="topic" msg={errors.topic} />
        </div>
      </div>
      {v.product && (
        <div>
          <label htmlFor="product" className="field-label">Product</label>
          <input id="product" name="product" className="field" value={v.product} onChange={set("product")} />
        </div>
      )}
      <div>
        <label htmlFor="message" className="field-label">Message<Req /></label>
        <textarea {...fieldProps("message", errors)} rows={6} className="field min-h-40" value={v.message} onChange={set("message")}
          placeholder="Tell us about your room, what you listen to or watch, and what you'd like to achieve." />
        <FieldError id="message" msg={errors.message} />
      </div>
      <fieldset>
        <legend className="field-label">Preferred way to reach you</legend>
        <div className="mt-1 flex flex-wrap gap-3">
          {["Email", "Phone", "WhatsApp"].map((m) => (
            <label key={m} className="choice !py-3"><input type="radio" name="contact" value={m} checked={v.contact === m} onChange={set("contact")} />{m}</label>
          ))}
        </div>
      </fieldset>
      <div>
        <label className="flex items-start gap-3 text-sm text-silver">
          <input {...fieldProps("consent", errors)} type="checkbox" className="checkbox" checked={!!v.consent} onChange={set("consent")} />
          <span>I agree that Cinexphere may use these details to reply to my enquiry, as described in the Privacy Policy.<Req /></span>
        </label>
        <FieldError id="consent" msg={errors.consent} />
      </div>
      <button type="submit" className="btn btn-primary w-full sm:w-auto" disabled={busy} aria-busy={busy}>{busy ? "Sending…" : "Send Enquiry"}</button>
    </form>
  );
}

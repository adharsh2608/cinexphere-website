"use client";
import { useMemo, useState } from "react";
import { submitForm, emailRe, phoneRe, mailtoFor, type SubmitResult } from "@/lib/forms";
import { ErrorSummary, FieldError, Req, SubmitOutcome, fieldProps, type Errors } from "./FormParts";

const sessionTypes = [
  { value: "Two-channel stereo", title: "Two-channel stereo", text: "Hear how a matched stereo system presents your music." },
  { value: "Home theatre", title: "Home theatre", text: "Experience multi-channel film sound and picture." },
  { value: "Not sure yet", title: "Help me choose", text: "Talk through your room and goals with our team first." },
];
const empty = { session: "", date: "", time: "", altDate: "", guests: "1", room: "", size: "", equipment: "", budget: "", name: "", email: "", phone: "", notes: "", consent: "" };
const labels: Record<string, string> = { session: "Session type", date: "Preferred date", time: "Preferred time", altDate: "Alternative date", name: "Full name", email: "Email", phone: "Phone", consent: "Consent" };

const isoDay = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

export default function BookingForm() {
  const [v, setV] = useState(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<SubmitResult | null>(null);
  const minDate = useMemo(() => { const d = new Date(); d.setDate(d.getDate() + 1); return isoDay(d); }, []);

  const set = (k: keyof typeof empty) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const val = e.target.type === "checkbox" ? ((e.target as HTMLInputElement).checked ? "yes" : "") : e.target.value;
    setV((x) => ({ ...x, [k]: val }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  function validate(): Errors {
    const e: Errors = {};
    if (!v.session) e.session = "Choose the type of session.";
    if (!v.date) e.date = "Choose a preferred date.";
    else if (v.date < minDate) e.date = "Choose a date from tomorrow onwards.";
    if (!v.time) e.time = "Choose a preferred time of day.";
    if (v.altDate && v.altDate < minDate) e.altDate = "Choose a date from tomorrow onwards.";
    if (v.altDate && v.altDate === v.date) e.altDate = "Choose a different day from your preferred date.";
    if (v.name.trim().length < 2) e.name = "Enter your name.";
    if (!emailRe.test(v.email.trim())) e.email = "Enter an email address like name@example.com.";
    if (!phoneRe.test(v.phone.trim())) e.phone = "Enter a phone number so we can confirm your session.";
    if (!v.consent) e.consent = "Please agree so we can arrange your session.";
    return e;
  }

  const payload = () => ({
    "Session type": v.session, "Preferred date": v.date, "Preferred time": v.time, "Alternative date": v.altDate, Guests: v.guests,
    "Room type": v.room, "Room size": v.size, "Current equipment": v.equipment, Budget: v.budget,
    Name: v.name, Email: v.email, Phone: v.phone, Notes: v.notes,
  });

  async function onSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.values(e).some(Boolean)) { setTimeout(() => document.getElementById("form-errors")?.focus(), 0); return; }
    setBusy(true);
    setResult(await submitForm("booking", payload()));
    setBusy(false);
  }

  if (result) return <SubmitOutcome result={result} name={v.name} what="booking request" mailto={mailtoFor(`Listening session request: ${v.session}`, payload())}
    onReset={() => { if (result.status !== "error") setV(empty); setResult(null); }} />;

  const step = (n: string, t: string) => <legend className="mb-6 flex items-baseline gap-4"><span className="t-label text-silver">{n}</span><span className="t-h2">{t}</span></legend>;

  return (
    <form noValidate onSubmit={onSubmit} className="space-y-14">
      <ErrorSummary errors={errors} labels={labels} />
      <fieldset aria-describedby={errors.session ? "session-error" : undefined}>
        {step("01", "Choose your session")}
        <div className="grid gap-3 md:grid-cols-3">
          {sessionTypes.map((s, i) => (
            <label key={s.value} className="choice h-full">
              <input type="radio" name="session" id={i === 0 ? "session" : undefined} value={s.value} checked={v.session === s.value} onChange={set("session")} />
              <span><span className="block font-semibold">{s.title}</span><span className="mt-1 block text-sm text-silver">{s.text}</span></span>
            </label>
          ))}
        </div>
        <FieldError id="session" msg={errors.session} />
      </fieldset>

      <fieldset>
        {step("02", "Pick a time")}
        <div className="grid gap-7 md:grid-cols-2">
          <div>
            <label htmlFor="date" className="field-label">Preferred date<Req /></label>
            <input {...fieldProps("date", errors)} type="date" min={minDate} className="field" value={v.date} onChange={set("date")} />
            <FieldError id="date" msg={errors.date} />
          </div>
          <div>
            <label htmlFor="time" className="field-label">Preferred time<Req /></label>
            <select {...fieldProps("time", errors)} className="field" value={v.time} onChange={set("time")}>
              <option value="">Choose one</option><option>Morning</option><option>Afternoon</option><option>Evening</option>
            </select>
            <FieldError id="time" msg={errors.time} />
          </div>
          <div>
            <label htmlFor="altDate" className="field-label">Alternative date</label>
            <input {...fieldProps("altDate", errors)} type="date" min={minDate} className="field" value={v.altDate} onChange={set("altDate")} />
            <FieldError id="altDate" msg={errors.altDate} />
          </div>
          <div>
            <label htmlFor="guests" className="field-label">How many people will attend?</label>
            <select id="guests" name="guests" className="field" value={v.guests} onChange={set("guests")}>
              {["1", "2", "3", "4", "5 or more"].map((g) => <option key={g}>{g}</option>)}
            </select>
          </div>
        </div>
        <p className="t-caption mt-5">We will confirm the exact time with you. A request is not a confirmed booking until we have replied.</p>
      </fieldset>

      <fieldset>
        {step("03", "About your room")}
        <div className="grid gap-7 md:grid-cols-2">
          <div>
            <label htmlFor="room" className="field-label">Room type</label>
            <select id="room" name="room" className="field" value={v.room} onChange={set("room")}>
              <option value="">Choose one</option>
              {["Living room", "Dedicated listening room", "Dedicated home theatre", "Bedroom or study", "New build or renovation", "Other"].map((r) => <option key={r}>{r}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="size" className="field-label">Approximate room size</label>
            <input id="size" name="size" className="field" placeholder="e.g. 5 m × 4 m" value={v.size} onChange={set("size")} />
          </div>
          <div className="md:col-span-2">
            <label htmlFor="equipment" className="field-label">Current equipment, if any</label>
            <textarea id="equipment" name="equipment" rows={3} className="field" value={v.equipment} onChange={set("equipment")} />
          </div>
          <div className="md:col-span-2">
            <label htmlFor="budget" className="field-label">Approximate budget</label>
            <input id="budget" name="budget" className="field" placeholder="Optional. It helps us prepare the right demonstration." value={v.budget} onChange={set("budget")} />
          </div>
        </div>
      </fieldset>

      <fieldset>
        {step("04", "Your details")}
        <div className="grid gap-7 md:grid-cols-2">
          <div>
            <label htmlFor="name" className="field-label">Full name<Req /></label>
            <input {...fieldProps("name", errors)} className="field" autoComplete="name" value={v.name} onChange={set("name")} />
            <FieldError id="name" msg={errors.name} />
          </div>
          <div>
            <label htmlFor="phone" className="field-label">Phone<Req /></label>
            <input {...fieldProps("phone", errors)} type="tel" className="field" autoComplete="tel" inputMode="tel" value={v.phone} onChange={set("phone")} />
            <FieldError id="phone" msg={errors.phone} />
          </div>
          <div className="md:col-span-2">
            <label htmlFor="email" className="field-label">Email<Req /></label>
            <input {...fieldProps("email", errors)} type="email" className="field" autoComplete="email" inputMode="email" value={v.email} onChange={set("email")} />
            <FieldError id="email" msg={errors.email} />
          </div>
          <div className="md:col-span-2">
            <label htmlFor="notes" className="field-label">Anything else we should know?</label>
            <textarea id="notes" name="notes" rows={4} className="field" placeholder="Music or films you'd like to hear, accessibility needs, parking…" value={v.notes} onChange={set("notes")} />
          </div>
        </div>
        <div className="mt-7">
          <label className="flex items-start gap-3 text-sm text-silver">
            <input {...fieldProps("consent", errors)} type="checkbox" className="checkbox" checked={!!v.consent} onChange={set("consent")} />
            <span>I agree that Cinexphere may use these details to arrange my listening session, as described in the Privacy Policy.<Req /></span>
          </label>
          <FieldError id="consent" msg={errors.consent} />
        </div>
      </fieldset>

      <button type="submit" className="btn btn-primary w-full sm:w-auto" disabled={busy} aria-busy={busy}>{busy ? "Sending…" : "Request Listening Session"}</button>
    </form>
  );
}

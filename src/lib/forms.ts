import { site } from "@/content/site";

export type SubmitResult = { status: "sent" } | { status: "not-connected" } | { status: "error"; message: string };

/**
 * Delivers a form as JSON to NEXT_PUBLIC_FORM_ENDPOINT.
 * Until an endpoint is configured, nothing is sent and the UI says so plainly.
 */
export async function submitForm(kind: "enquiry" | "booking", data: Record<string, string>): Promise<SubmitResult> {
  if (!site.formEndpoint) {
    await new Promise((r) => setTimeout(r, 500));
    return { status: "not-connected" };
  }
  try {
    const res = await fetch(site.formEndpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ form: kind, submittedAt: new Date().toISOString(), ...data }),
    });
    if (!res.ok) return { status: "error", message: `The server responded with ${res.status}.` };
    return { status: "sent" };
  } catch {
    return { status: "error", message: "We couldn't reach the server. Please check your connection and try again." };
  }
}

export const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const phoneRe = /^[+()\d\s-]{7,20}$/;

export function mailtoFor(subject: string, data: Record<string, string>): string | null {
  if (!site.contact.email) return null;
  const body = Object.entries(data).filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join("\n");
  return `mailto:${site.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

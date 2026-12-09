/**
 * Company details. Anything set to null is not yet confirmed by Cinexphere and
 * is shown on the site as "to be confirmed" (never invented). Fill these in
 * and the phone, email and WhatsApp links switch on automatically.
 */
export const site = {
  name: "Cinexphere",
  tagline: "DESIGNED FOR SOUND. BUILT FOR LISTENING.",
  commitment: "To deliver exceptional sound, professional service and lasting customer satisfaction.",
  description:
    "Cinexphere designs, supplies, installs and supports premium two-channel stereo and home theatre systems, matched to your room, your listening and your budget.",
  /** Public site URL, used for canonical links and the sitemap. */
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.example.com",
  contact: {
    /** e.g. "+91 98xxx xxxxx" as it should be displayed. */
    phone: null as string | null,
    /** WhatsApp number in international format, digits only, e.g. "9198xxxxxxxx". Only add a verified number. */
    whatsapp: null as string | null,
    email: null as string | null,
    address: null as string[] | null,
    mapUrl: null as string | null,
    hours: null as { days: string; time: string }[] | null,
  },
  social: [
    { name: "Instagram", url: null as string | null },
    { name: "YouTube", url: null as string | null },
    { name: "Facebook", url: null as string | null },
    { name: "LinkedIn", url: null as string | null },
  ],
  /**
   * Where enquiry and booking forms are delivered. Set NEXT_PUBLIC_FORM_ENDPOINT
   * to any service that accepts a JSON POST (Formspree, Basin, Getform, your own API).
   */
  formEndpoint: process.env.NEXT_PUBLIC_FORM_ENDPOINT || "",
};

export const nav = [
  { label: "Home", path: "/" },
  { label: "About Us", path: "/about" },
  { label: "Our Services", path: "/services" },
  { label: "Products", path: "/products" },
  { label: "Projects", path: "/projects" },
  { label: "Contact", path: "/contact" },
];

export const telHref = (n: string) => `tel:${n.replace(/[^\d+]/g, "")}`;
export const whatsappHref = (n: string, text = "Hello Cinexphere, I'd like to talk about a listening session.") =>
  `https://wa.me/${n.replace(/\D/g, "")}?text=${encodeURIComponent(text)}`;

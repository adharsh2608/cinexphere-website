/**
 * PRODUCT CATALOGUE — PLACEHOLDER CONTENT
 * Cinexphere has not yet supplied product data. Every entry below is a
 * clearly labelled placeholder: no manufacturer, model, specification or
 * price has been invented. Replace `manufacturer`, `model`, `specs[].value`
 * and `price` with verified details and set `placeholder: false`.
 */
export type ProductCategory = { slug: string; name: string; singular: string; description: string };

export const productCategories: ProductCategory[] = [
  { slug: "floor-standing-speakers", name: "Floor-standing speakers", singular: "Floor-standing speaker", description: "Full-range speakers for rooms where scale and presence matter." },
  { slug: "bookshelf-speakers", name: "Bookshelf speakers", singular: "Bookshelf speaker", description: "Compact speakers for stands or furniture, with precise imaging." },
  { slug: "subwoofers", name: "Subwoofers", singular: "Subwoofer", description: "Controlled, room-matched low frequencies for music and film." },
  { slug: "amplifiers", name: "Amplifiers", singular: "Amplifier", description: "Integrated and power amplifiers to drive your speakers properly." },
  { slug: "av-receivers", name: "AV receivers", singular: "AV receiver", description: "The hub of a home theatre: decoding, switching and amplification." },
  { slug: "stereo-systems", name: "Stereo systems", singular: "Stereo system", description: "Matched two-channel packages, planned as one system." },
  { slug: "home-theatre-systems", name: "Home theatre systems", singular: "Home theatre system", description: "Matched multi-channel speaker and electronics packages." },
  { slug: "audio-accessories", name: "Audio accessories", singular: "Audio accessory", description: "Cables, stands and isolation that complete a system." },
];

export type Spec = { label: string; value: string | null };
export type Product = {
  slug: string;
  category: string;
  placeholder: boolean;
  manufacturer: string | null;
  model: string | null;
  summary: string;
  image: string;
  alt: string;
  specs: Spec[];
  /** Only set when verified and supplied by Cinexphere. */
  price: string | null;
  featured?: boolean;
};

const tbc = (labels: string[]): Spec[] => labels.map((label) => ({ label, value: null }));

export const products: Product[] = [
  { slug: "floor-standing-speaker", category: "floor-standing-speakers", placeholder: true, manufacturer: null, model: null, featured: true,
    summary: "Placeholder for a floor-standing speaker. Manufacturer, model and details will be added once supplied.",
    image: "prod-floorstanding", alt: "Illustrative render of a walnut floor-standing speaker",
    specs: tbc(["Type", "Drive units", "Frequency response", "Sensitivity", "Nominal impedance", "Dimensions"]), price: null },
  { slug: "bookshelf-speaker", category: "bookshelf-speakers", placeholder: true, manufacturer: null, model: null, featured: true,
    summary: "Placeholder for a bookshelf speaker. Manufacturer, model and details will be added once supplied.",
    image: "prod-bookshelf", alt: "Illustrative render of a compact walnut bookshelf speaker on a stand",
    specs: tbc(["Type", "Drive units", "Frequency response", "Sensitivity", "Nominal impedance", "Dimensions"]), price: null },
  { slug: "subwoofer", category: "subwoofers", placeholder: true, manufacturer: null, model: null,
    summary: "Placeholder for a subwoofer. Manufacturer, model and details will be added once supplied.",
    image: "prod-subwoofer", alt: "Illustrative render of a gloss black cube subwoofer",
    specs: tbc(["Drive unit", "Amplifier power", "Frequency response", "Connections", "Dimensions"]), price: null },
  { slug: "integrated-amplifier", category: "amplifiers", placeholder: true, manufacturer: null, model: null, featured: true,
    summary: "Placeholder for an integrated amplifier. Manufacturer, model and details will be added once supplied.",
    image: "prod-amplifier", alt: "Illustrative render of an integrated amplifier with two lit level meters",
    specs: tbc(["Power output", "Inputs", "Outputs", "Frequency response", "Dimensions"]), price: null },
  { slug: "av-receiver", category: "av-receivers", placeholder: true, manufacturer: null, model: null, featured: true,
    summary: "Placeholder for an AV receiver. Manufacturer, model and details will be added once supplied.",
    image: "prod-receiver", alt: "Illustrative render of a black AV receiver with a front display",
    specs: tbc(["Channels", "Power output", "Supported formats", "HDMI inputs and outputs", "Dimensions"]), price: null },
  { slug: "stereo-system", category: "stereo-systems", placeholder: true, manufacturer: null, model: null,
    summary: "Placeholder for a matched stereo system. Components and details will be added once supplied.",
    image: "prod-stereo-system", alt: "Illustrative render of a pair of bookshelf speakers on stands with an amplifier",
    specs: tbc(["Speakers", "Amplification", "Sources", "Suggested room size"]), price: null },
  { slug: "home-theatre-system", category: "home-theatre-systems", placeholder: true, manufacturer: null, model: null,
    summary: "Placeholder for a home theatre speaker system. Components and details will be added once supplied.",
    image: "prod-theatre-system", alt: "Illustrative render of floor-standing speakers, a centre speaker and a subwoofer",
    specs: tbc(["Configuration", "Front speakers", "Centre speaker", "Subwoofer", "Suggested room size"]), price: null },
  { slug: "audio-accessories", category: "audio-accessories", placeholder: true, manufacturer: null, model: null,
    summary: "Placeholder for audio accessories. Product names and details will be added once supplied.",
    image: "prod-accessories", alt: "Illustrative render of a speaker cable with plugs and three metal isolation cones",
    specs: tbc(["Type", "Compatibility", "Length or size", "Finish"]), price: null },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const categoryName = (slug: string) => productCategories.find((c) => c.slug === slug)?.name ?? slug;
export const productTitle = (p: Product) =>
  p.manufacturer && p.model ? `${p.manufacturer} ${p.model}` : productCategories.find((c) => c.slug === p.category)?.singular ?? p.slug;

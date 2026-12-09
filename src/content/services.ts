export type Service = {
  slug: string;
  number: string;
  name: string;
  /** Exact one-line description from the brand guidelines. */
  short: string;
  image: string;
  alt: string;
  intro: string;
  includes: string[];
  idealFor: string[];
};

/** The seven services, in the exact order and wording set by the brand guidelines. */
export const services: Service[] = [
  {
    slug: "two-channel-stereo-systems",
    number: "01",
    name: "Two-Channel Stereo Systems",
    short: "High-fidelity stereo for dedicated music listening.",
    image: "svc-stereo",
    alt: "A pair of floor-standing speakers and an integrated amplifier in a dark listening room with wooden acoustic slats",
    intro:
      "A great stereo system disappears and leaves only the music. We match speakers, amplification and sources to your room and the way you listen, then set them up so the stereo image is focused and natural from your chair.",
    includes: [
      "Listening session to understand your music, room and preferences",
      "Matched speaker, amplifier and source recommendations",
      "Speaker placement and listening-position set-up",
      "Clean, tidy installation and cabling",
      "Final listening check with you before handover",
    ],
    idealFor: ["Dedicated listening rooms", "Living spaces where music comes first", "Vinyl, streaming and digital collections"],
  },
  {
    slug: "home-theatre-systems",
    number: "02",
    name: "Home Theatre Systems",
    short: "Multi-channel cinema sound and picture for the home.",
    image: "theatre-seat",
    alt: "A dedicated home theatre with a wide screen, fabric acoustic walls and two rows of recliner seats",
    intro:
      "From a refined living-room system to a dedicated cinema room, we design multi-channel sound and picture around your space, seating and viewing habits, so every seat feels like the right one.",
    includes: [
      "Room, seating and screen-size planning",
      "Speaker layout for multi-channel and immersive formats",
      "Display or projector and screen recommendations",
      "Installation, cable management and calibration",
      "A simple walkthrough of how to use the system",
    ],
    idealFor: ["Dedicated cinema rooms", "Media and family rooms", "Upgrading from a soundbar"],
  },
  {
    slug: "audio-equipment-sales",
    number: "03",
    name: "Audio Equipment Sales",
    short: "Genuine, authorised audio and AV products.",
    image: "showroom",
    alt: "Speakers of different sizes displayed on a low platform under individual spotlights",
    intro:
      "We supply genuine, authorised audio and AV products, recommended for how well they suit your room and system rather than what is easiest to sell.",
    includes: [
      "Advice on speakers, amplifiers, receivers, sources and accessories",
      "Genuine products with clear details of what is included",
      "Transparent pricing in writing",
      "Option to audition before you decide, where available",
    ],
    idealFor: ["New systems", "Single-component upgrades", "Accessories and finishing touches"],
  },
  {
    slug: "professional-installation",
    number: "04",
    name: "Professional Installation",
    short: "Neat, tested and documented installation work.",
    image: "rack",
    alt: "An equipment rack with amplifiers, a receiver and a turntable between two floor-standing speakers",
    intro:
      "Good equipment deserves careful installation. Our team installs every system neatly, tests it thoroughly and documents what has been done, so it is easy to use and easy to support later.",
    includes: [
      "Site survey and installation plan",
      "Neat cable routing and equipment placement",
      "Speaker positioning and system testing",
      "Documentation of connections and settings",
      "Clean-up and handover",
    ],
    idealFor: ["New systems", "Equipment bought elsewhere", "Renovations and new builds"],
  },
  {
    slug: "audio-home-theatre-consultancy",
    number: "05",
    name: "Audio & Home Theatre Consultancy",
    short: "Expert advice matched to the room, budget and use.",
    image: "plan",
    alt: "Overhead view of a listening room showing two speakers, a chair and the listening triangle between them",
    intro:
      "Not sure where to start? We look at your room, budget and how you will use the system, then explain the options in plain words so you can decide with confidence.",
    includes: [
      "Room and usage assessment",
      "Budget-led system options with clear trade-offs",
      "Speaker placement and acoustic guidance",
      "Advice for architects, designers and builders",
    ],
    idealFor: ["Planning a new room", "Choosing between options", "Working alongside an interior designer"],
  },
  {
    slug: "system-design-upgrades",
    number: "06",
    name: "System Design & Upgrades",
    short: "New system plans and upgrades to existing setups.",
    image: "svc-design",
    alt: "Low view across a listening room towards a pair of walnut floor-standing speakers",
    intro:
      "Whether you are starting fresh or improving what you already own, we plan systems that make sense as a whole, and upgrades that deliver a real, audible difference.",
    includes: [
      "Review of your current system and room",
      "Upgrade paths in sensible stages",
      "Complete system plans for new spaces",
      "Integration of existing equipment where it still performs",
    ],
    idealFor: ["Existing systems that no longer satisfy", "Adding a room or zone", "Moving from stereo to home theatre"],
  },
  {
    slug: "service-after-sales-support",
    number: "07",
    name: "Service & After-Sales Support",
    short: "Calibration, servicing and ongoing support.",
    image: "meter",
    alt: "Close-up of an amplifier front panel with two warm-lit level meters",
    intro:
      "Our relationship continues after installation. We follow up, recalibrate when your room or system changes, and help with servicing so your system keeps sounding its best.",
    includes: [
      "Follow-up after installation",
      "Recalibration and set-up checks",
      "Servicing support and fault diagnosis",
      "Help with software and settings",
    ],
    idealFor: ["Systems we installed", "Systems that need a check-up", "Rooms that have changed"],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);

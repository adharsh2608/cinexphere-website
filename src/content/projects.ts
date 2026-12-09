/**
 * PROJECT PORTFOLIO — SAMPLE LAYOUTS ONLY
 * No completed Cinexphere installations have been supplied yet. These entries
 * exist only to show how a project page is laid out and are labelled as
 * samples everywhere they appear. Replace them with real projects (with the
 * client's permission and real photographs) and set `sample: false`.
 */
export const projectCategories = [
  { slug: "residential-audio", name: "Residential Audio" },
  { slug: "dedicated-home-theatre", name: "Dedicated Home Theatre" },
  { slug: "stereo-listening-rooms", name: "Stereo Listening Rooms" },
];

export type Project = {
  slug: string;
  sample: boolean;
  title: string;
  category: string;
  roomType: string;
  images: { src: string; alt: string }[];
  equipment: string[] | null;
  approach: string;
};

export const projects: Project[] = [
  {
    slug: "sample-stereo-listening-room",
    sample: true,
    title: "Sample project: stereo listening room",
    category: "stereo-listening-rooms",
    roomType: "Dedicated two-channel listening room",
    images: [
      { src: "hero", alt: "Illustrative render of a stereo listening room with wooden acoustic slats" },
      { src: "intro", alt: "Illustrative render of a lounge chair facing a pair of floor-standing speakers" },
      { src: "plan", alt: "Illustrative overhead render showing the listening triangle" },
    ],
    equipment: null,
    approach:
      "This is a sample layout. A real project page will describe the room, the client's listening priorities, and why the chosen speakers, electronics and placement suit them.",
  },
  {
    slug: "sample-dedicated-home-theatre",
    sample: true,
    title: "Sample project: dedicated home theatre",
    category: "dedicated-home-theatre",
    roomType: "Dedicated cinema room",
    images: [
      { src: "theatre", alt: "Illustrative render of a home theatre with two rows of recliners" },
      { src: "theatre-seat", alt: "Illustrative render of the screen seen from the front row" },
    ],
    equipment: null,
    approach:
      "This is a sample layout. A real project page will explain the seating, screen and speaker layout, and how the room was treated and calibrated.",
  },
  {
    slug: "sample-residential-audio",
    sample: true,
    title: "Sample project: residential audio",
    category: "residential-audio",
    roomType: "Living room system",
    images: [
      { src: "svc-design", alt: "Illustrative render of a living space with walnut speakers" },
      { src: "rack", alt: "Illustrative render of an equipment rack" },
    ],
    equipment: null,
    approach:
      "This is a sample layout. A real project page will show how the system was integrated into the home, what was installed, and how it is used day to day.",
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
export const projectCategoryName = (slug: string) => projectCategories.find((c) => c.slug === slug)?.name ?? slug;

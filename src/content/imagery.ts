/**
 * Photography.
 *
 * Three kinds, each with its own rule:
 *
 * - The home hero: Mumbai's completed coastal road (Unsplash licence,
 *   downloaded and served from this site so the page never depends on, or
 *   sends visitors to, a third-party image server).
 * - Symbolic plates, one per idea, printed in the house hue (see `.plate` in
 *   globals.css). All are public domain / CC0, from the WordPress Photo
 *   Directory (wordpress.org/photos) and rawpixel's public-domain collection:
 *     a contract being signed — a transaction brought to close
 *     an exchange board — the public markets
 *     kintsugi bowl — a break repaired so the object is whole again
 *     banyan tree, Pune — a firm that put down roots and kept spreading
 *     Howrah Bridge, Kolkata — the city where the firm began
 *     expressway at night — the highway financings in Selected Transactions
 *     compass rose — direction, which is what a board sets
 * - The firm's own photographs of its people, from the event gallery on
 *   cfml.in. Shown in natural colour.
 *
 * Local files live in public/images as name-640/1080/1280/1920.webp; reference them
 * here as /images/name.webp and the image loader picks the size.
 */

export type Photo = { src: string; alt: string };

export const imagery = {
  heroAfter: {
    src: "/images/hero-after.webp",
    alt: "A completed interchange curving along the Mumbai coast, with the city skyline beyond",
  },
  regulatory: { src: "/images/regulatory.webp", alt: "An aerial view of Mumbai and its coastline" },

  transactionAdvisory: { src: "/images/transaction-advisory.webp", alt: "A hand signing a contract on the signature line" },
  equityCapitalMarkets: { src: "/images/ecm.webp", alt: "A stock exchange board showing share prices" },
  stressedAssets: {
    src: "/images/stressed.webp",
    alt: "A ceramic bowl repaired with gold along its cracks, in the Japanese kintsugi tradition",
  },
  history: { src: "/images/history.webp", alt: "A banyan tree in Pune, its aerial roots grown into new trunks" },
  kolkata: { src: "/images/kolkata.webp", alt: "Howrah Bridge over the Hooghly in Kolkata, lit at night" },
  transactions: { src: "/images/transactions.webp", alt: "An expressway and interchange seen from above at night" },
  governance: { src: "/images/governance.webp", alt: "A compass rose set into a wooden deck" },

  team: { src: "/images/retreat-2024.webp", alt: "The CFM team in matching green shirts at the 2024 Team Synergy Retreat" },
  offsite: { src: "/images/offsite-2026.webp", alt: "The CFM team together at the 2026 off-site" },
  townhall: {
    src: "/images/townhall-2022.webp",
    alt: "Colleagues smiling around a table at the firm's first town hall",
  },
} as const satisfies Record<string, Photo>;

/** The firm's own photographs, from the event gallery on cfml.in. */
export const moments: readonly (Photo & { title: string; year: string })[] = [
  {
    title: "Team Synergy Retreat",
    year: "2024",
    src: "/images/retreat-2024.webp",
    alt: "The CFM team in matching green shirts at the 2024 retreat",
  },
  {
    title: "Our First Town Hall",
    year: "2022",
    src: "/images/townhall-2022.webp",
    alt: "Colleagues smiling around a table at the firm's first town hall",
  },
  {
    title: "International Women's Day",
    year: "",
    src: "/images/womens-day.webp",
    alt: "The women of CFM together at the office on International Women's Day",
  },
  {
    title: "Christmas and New Year",
    year: "2023",
    src: "/images/christmas-2023.webp",
    alt: "Colleagues gathered on the office staircase for the Christmas celebration",
  },
  {
    title: "Lunch Celebrations",
    year: "",
    src: "/images/lunch.webp",
    alt: "Colleagues at lunch together in a restaurant",
  },
];

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const widths = [640, 1080, 1280, 1920] as const;

/**
 * src and srcSet for a plain <img> (the taste kit's moments take a plain
 * image as a direct child of their figure, not next/image's markup).
 */
export function imgAttrs(photo: Photo) {
  const at = (w: number) => `${basePath}${photo.src.replace(/\.webp$/, `-${w}.webp`)}`;
  return {
    src: at(1920),
    srcSet: widths.map((w) => `${at(w)} ${w}w`).join(", "),
    alt: photo.alt,
  };
}

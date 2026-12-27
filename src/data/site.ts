// Central place for club-wide info. Edit these and they update everywhere
// (header, footer, page titles, structured data, etc.).

export const site = {
  name: "Ατρόμητος Πλαγιαρίου F.C.",
  shortName: "Ατρόμητος Πλαγιαρίου",
  nickname: "Ατρόμητος",
  founded: 1952,
  town: "Πλαγιάρι, Θεσσαλονίκη",
  // Used for absolute URLs (canonical, Open Graph). Custom domain (apex).
  url: "https://atromitosplagiariou.gr",
  description:
    "Επίσημη ιστοσελίδα του Ατρόμητου Πλαγιαρίου F.C. — νέα, αγώνες, ρόστερ και η ιστορία του συλλόγου.",
  email: "atromitosplagiarioufc@gmail.com",
  phone: "2392 303985",
  social: {
    facebook: "https://www.facebook.com/AtromitosP",
    instagram: "",
    youtube: "",
  },
} as const;

// Main navigation. A item can be a plain link, or a parent with `children`
// (rendered as a dropdown on desktop / a group on mobile).
export type NavLeaf = { label: string; href: string };
export type NavHeading = { heading: string }; // non-clickable group label in a dropdown
export type NavChild = NavLeaf | NavHeading;
export type NavParent = { label: string; children: NavChild[] };
export type NavItem = NavLeaf | NavParent;

export const nav: NavItem[] = [
  { label: "Αρχική", href: "/" },
  { label: "Ο Σύλλογος", href: "/about" },
  { label: "Νέα", href: "/news" },
  { label: "Ομάδες", href: "/squads" },
  {
    label: "Αποτελέσματα",
    children: [
      { heading: "Ανδρική Ομάδα" },
      { label: "Πρωτάθλημα", href: "/protathlima" },
      { label: "Κύπελλο", href: "/kypello" },
      { heading: "Κ17" },
      { label: "Πρωτάθλημα", href: "/protathlima-k17" },
    ],
  },
];

export const isNavParent = (item: NavItem): item is NavParent => "children" in item;
export const isNavHeading = (child: NavChild): child is NavHeading => "heading" in child;

// Team sponsors shown in the footer strip. For each: a `name`, a `logo` image in
// /public/sponsors/ (a transparent PNG or SVG reads best), and the sponsor's
// `url`. Entries without a `logo` render a placeholder tile until you add one.
// The whole sponsors band is hidden while this array is empty — add a sponsor
// below to make it appear, e.g.
//   { name: "Χορηγός ΑΕ", logo: "/sponsors/xorigos.png", url: "https://…" },
export type Sponsor = { name: string; logo?: string; url?: string };
export const sponsors: Sponsor[] = [];

// Home ground, used for the footer map.
// `mapQuery` is what Google Maps searches for — a place name or exact "lat,lng".
// For a guaranteed-correct pin, set it to coordinates (e.g. "40.4497,22.9906")
// copied from Google Maps (right-click the spot → the coords at the top).
export const stadium = {
  name: "Γήπεδο Πλαγιαρίου «Αθ. Πλώτσικας»",
  mapQuery: "Γήπεδο Πλαγιαρίου Ατρόμητος",
};

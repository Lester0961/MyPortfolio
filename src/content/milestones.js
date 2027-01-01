import { media } from "./media";

export const thesisGallery = [
  {
    id: "portal",
    label: "Portal",
    kind: "screenshot",
    caption: "The SISP public portal for Regis Marie College.",
    image: {
      ...media.sisp,
      alt: "SISP public homepage for Regis Marie College",
    },
  },
  {
    id: "submission",
    label: "Submission day",
    kind: "photograph",
    caption:
      "Bookbind submission at RMC: our final day as fourth-year BSCS students.",
    image: {
      ...media.submission,
      alt: "Four people with a bound volume and a laptop displaying an RMC website at bookbind submission",
    },
  },
  {
    id: "bound",
    label: "Bound thesis",
    kind: "photograph",
    caption: "Our bound SISP thesis cover, dated September 2026.",
    image: {
      ...media.bound,
      alt: "Navy and gold SISP bound thesis cover with the formal title, three co-author names, and September 2026 cover date",
    },
  },
];

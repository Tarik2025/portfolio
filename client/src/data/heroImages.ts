export interface HeroImage {
  src: string;
  alt: string;
  caption: string;
  credit?: { label: string; href: string };
}

export const heroImages = {
  portrait: {
    src: "/images/Profile.jpg",
    alt: "Mahammad Tarik by a lakeside at dusk",
    caption: "Mahammad Tarik",
  },
  computing: {
    src: "/images/computing-nasa.jpg",
    alt: "A row of processors in NASA's Discover supercomputer",
    caption: "Discover supercomputer. Illustrative computing image.",
    credit: {
      label: "NASA / Pat Izzo",
      href: "https://images.nasa.gov/details/GSFC_20171208_Archive_e002032",
    },
  },
  clinical: {
    src: "/images/clinical-research-nih.jpg",
    alt: "A medical laboratory scientist working at a laboratory bench",
    caption: "Clinical research illustration, not an Emmes facility.",
    credit: {
      label: "NIH / Public domain",
      href: "https://commons.wikimedia.org/wiki/File:Medical_Laboratory_Scientist_US_NIH.jpg",
    },
  },
  water: {
    src: "/images/river-flow-nasa.jpg",
    alt: "NASA visualization of water storage in the world's river basins",
    caption: "Global river storage and flow. Illustrative, not my research output.",
    credit: {
      label: "NASA",
      href: "https://images.nasa.gov/details/PIA26119",
    },
  },
  antenna: {
    src: "/images/antenna-nasa.jpg",
    alt: "The DSS-53 radio antenna at NASA's Deep Space Network in Madrid",
    caption: "Deep Space Network antenna. Illustrative, not my antenna design.",
    credit: {
      label: "NASA / JPL-Caltech",
      href: "https://images.nasa.gov/details/PIA25136",
    },
  },
} satisfies Record<string, HeroImage>;

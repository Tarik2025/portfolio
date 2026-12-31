import type { ThemeName } from "./types";

export interface HeroImage {
  /** Replaces src for the active theme. */
  themed?: Record<ThemeName, string>;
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
  skills: {
    src: "/photos/skills-morning.jpg",
    themed: {
      morning: "/photos/skills-morning.jpg",
      afternoon: "/photos/skills-afternoon.jpg",
      night: "/photos/skills-night.jpg",
    },
    alt: "A laptop with source code on its screen",
    caption: "Writing code.",
  },
  emmes: {
    src: "/photos/emmes-morning.jpg",
    themed: {
      morning: "/photos/emmes-morning.jpg",
      afternoon: "/photos/emmes-afternoon.jpg",
      night: "/photos/emmes-night.jpg",
    },
    alt: "A team working on laptops and notes, or a city lit at night",
    caption: "Building software for clinical trials.",
  },
  experience: {
    src: "/photos/experience-morning.jpg",
    themed: {
      morning: "/photos/experience-morning.jpg",
      afternoon: "/photos/experience-afternoon.jpg",
      night: "/photos/experience-night.jpg",
    },
    alt: "A team working together with laptops, or an office building lit at night",
    caption: "Teamwork and applied engineering.",
  },
  projects: {
    src: "/images/projects/embedded.jpeg",
    alt: "A microprocessor on a circuit board with glowing data connections",
    caption: "Embedded systems and software project work.",
  },
  education: {
    src: "/images/CUK.jpg",
    alt: "Central University of Karnataka campus with the Indian flag",
    caption: "Central University of Karnataka, where I studied engineering.",
  },
  certifications: {
    src: "/images/certificates/BSC.jpeg",
    alt: "NPTEL online certificate awarded to Mahammad Tarik",
    caption: "A machine-learning certificate and one milestone in continued learning.",
  },
  achievements: {
    src: "/images/certificates/ML_page-0001.jpg",
    alt: "Machine learning and deep learning certificate awarded to Mahammad Tarik",
    caption: "A learning milestone in machine learning and deep learning.",
  },
  resume: {
    src: "/images/projects/resume.png",
    alt: "Illustration of a digital resume workspace",
    caption: "A concise view of experience, skills, and education.",
  },
  contact: {
    src: "/images/antenna-nasa.jpg",
    alt: "A NASA Deep Space Network radio antenna",
    caption: "A communication antenna. Illustrative image.",
    credit: {
      label: "NASA / JPL-Caltech",
      href: "https://images.nasa.gov/details/PIA25136",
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

export function getExperienceImageFallback(company: string): string {
  return company.toLowerCase().includes("emmes") ? "/images/emmes-logo.jpg" : heroImages.computing.src;
}

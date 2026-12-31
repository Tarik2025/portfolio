import type { EducationRecord, HomeContent } from "../../api-types";
import type { Achievement, Certification, Experience, Project, Skill } from "./types";
import {
  achievements,
  certifications,
  education,
  experiences,
  projects,
  skills,
} from "./portfolio";

export const fallbackHomeContent: HomeContent = {
  greeting: "Hello, I'm Mahammad Tarik",
  typingText: "Software Development Intern · Emmes Group",
  subtitle: "Software Engineer",
  description:
    "I’m Mahammad Tarik, a software engineer focused on building reliable products, clear systems, and accessible user experiences.",
  profileImage: "/images/Profile.jpg",
};

export const fallbackSkills: Skill[] = [...skills];
export const fallbackExperiences: Experience[] = [...experiences];
export const fallbackProjects: Project[] = [...projects];
export const fallbackCertifications: Certification[] = [...certifications];
export const fallbackAchievements: Achievement[] = [...achievements];

export const fallbackEducation: EducationRecord[] = [
  {
    id: "central-university-of-karnataka",
    school: education.school,
    degree: "B.Tech in Electronics and Communication Engineering",
    period: education.period,
    cgpa: "8.9",
    logo: "/images/logocuk.png",
    image: "/images/CUK.jpg",
    highlights: [
      "Worked on antenna design using ML, automatic irrigation systems, and image processing.",
      "Gained expertise in Machine Learning, IoT, RF Systems, and Embedded Design.",
      "Actively explored MERN Stack Development for full-stack applications.",
    ],
    coursework: [
      "Data Structures",
      "Analog & Digital Communication",
      "Machine Learning",
      "Signal Processing",
      "Embedded Systems",
      "IoT & Architecture",
      "RF & Microwave",
    ],
    order: 1,
  },
  {
    id: "narayana-junior-college",
    school: "Narayana Junior College",
    degree: "MPC (Maths, Physics, Chemistry)",
    period: "Jun 2018 – Mar 2020",
    cgpa: "9.1",
    logo: "/images/narayanalogo.png",
    image: "/images/naryana1.jpeg",
    highlights: [
      "Qualified JEE Mains with 89.9 percentile and JEE Advanced with 73 Marks.",
      "Built a strong foundation in Physics and Mathematics.",
    ],
    coursework: [],
    order: 2,
  },
  {
    id: "gautam-high-school",
    school: "Gautam High School",
    degree: "Secondary School Certificate (SSC)",
    period: "Jun 2017 – Mar 2018",
    cgpa: "9.3",
    logo: "/images/gautamlogo.png",
    image: "/images/gautam.jpeg",
    highlights: [
      "Scored distinction with 9.3 CGPA, excelling in all subjects.",
      "Recognized for discipline, consistency, and academic excellence.",
    ],
    coursework: [],
    order: 3,
  },
];

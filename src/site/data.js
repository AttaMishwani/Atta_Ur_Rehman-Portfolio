import revloft from "../assets/images/revloft (2).webp";
import revloft2 from "../assets/images/revloft (3).webp";
import revloft3 from "../assets/images/revloft (4).webp";
import home from "../assets/images/home.webp";
import home2 from "../assets/images/smarthome (2).webp";
import velox from "../assets/images/velox (3).webp";
import velox2 from "../assets/images/velox (4).webp";
import intelsoft from "../assets/images/intelsoft.webp";
import intelsoft2 from "../assets/images/intelsoft (1).webp";
import store from "../assets/images/intelstore.webp";
import store2 from "../assets/images/intelstore (2).webp";

const gh = "https://github.com/AttaMishwani";
const pages = "https://attamishwani.github.io";

export const links = {
  resume:
    "https://drive.google.com/file/d/1gpLgsTfDYUbWzjViaZncrez5VaMYnJrC/view?usp=drive_link",
  email: "atta.rehmanmishwani@gmail.com",
  linkedin: "https://www.linkedin.com/in/atta-ur-rehman-964a58317/",
  github: gh,
  whatsapp: "https://wa.me/923182619981",
};

export const jobs = [
  {
    period: "Apr 2026 - Jul 2026",
    role: "Shopify App Developer Intern",
    company: "Mean3 (Pvt) Limited",
    points: [
      "Built multiple Shopify apps from scratch, including a collection sorter and a product reviews app.",
      "Developed theme app extensions and admin UI extensions.",
      "Worked with the Admin and Storefront GraphQL APIs and webhooks.",
      "Used React Router v7, Polaris web components, Prisma ORM and SQL.",
    ],
  },
  {
    period: "2 months, 2025",
    role: "Frontend Developer Intern",
    company: "UMW Media",
    points: [
      "Built responsive UI sections using React, HTML, CSS and JavaScript.",
      "Added features and fixed UI issues in existing websites.",
      "Worked with senior developers to make designs work across devices.",
    ],
  },
];

export const sites = [
  {
    title: "Revloft",
    tag: "Client project",
    text: "Landing page for a marketing agency, built from Figma with GSAP animation.",
    images: [revloft, revloft2, revloft3],
    live: `${pages}/Revloft/`,
    code: `${gh}/Figma-Project`,
  },
  {
    title: "Smart Home",
    text: "Product landing page built from a Figma design.",
    images: [home, home2],
    live: `${pages}/Figma-Project/`,
    code: `${gh}/Figma-Project`,
  },
  {
    title: "Velox Agency",
    text: "Agency website with scroll animation in GSAP.",
    images: [velox, velox2],
    live: `${pages}/Velox---Digital-Agency/`,
    code: `${gh}/Velox---Digital-Agency`,
  },
  {
    title: "IntelSoft",
    text: "Website for a software company in HTML, CSS and JavaScript.",
    images: [intelsoft, intelsoft2],
    live: `${pages}/IntelSoft---Digital-Agency/`,
    code: `${gh}/IntelSoft---Digital-Agency`,
  },
  {
    title: "IntelStore",
    text: "Multi-page online store with a responsive layout.",
    images: [store, store2],
    live: `${pages}/IntelStore---Ecommerce-Website/`,
    code: `${gh}/IntelStore---Ecommerce-Website`,
  },
];

export const skills = [
  [
    "Shopify",
    [
      "Theme app extensions",
      "Admin UI extensions",
      "Admin GraphQL API",
      "Storefront GraphQL API",
      "Polaris",
      "Webhooks",
    ],
  ],
  [
    "Frontend",
    [
      "React",
      "JavaScript",
      "React Router",
      "Redux Toolkit",
      "TanStack Query",
      "Tailwind CSS",
      "Bootstrap",
      "GSAP",
      "HTML",
      "CSS",
    ],
  ],
  [
    "Backend",
    ["Node.js", "Express", "REST APIs", "GraphQL", "JWT auth"],
  ],
  ["Data", ["MongoDB", "SQL", "Prisma", "Firebase", "Supabase"]],
  ["Tools", ["Git", "GitHub", "Vite"]],
];

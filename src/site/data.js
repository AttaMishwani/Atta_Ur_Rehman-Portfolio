import revloft from "../assets/shots/revloft.jpg";
import smarthome from "../assets/shots/smarthome.jpg";
import velox from "../assets/shots/velox.jpg";
import intelsoft from "../assets/shots/intelsoft.jpg";
import intelstore from "../assets/shots/intelstore.jpg";

const gh = "https://github.com/AttaMishwani";
const pages = "https://attamishwani.github.io";

export const links = {
  resume:`${import.meta.env.BASE_URL}Atta_Ur_Rehman_Resume.pdf`,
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
    image: revloft,
    live: `${pages}/Revloft/`,
    code: `${gh}/Figma-Project`,
  },
  {
    title: "Smart Home",
    text: "Product landing page built from a Figma design.",
    image: smarthome,
    live: `${pages}/Figma-Project/`,
    code: `${gh}/Figma-Project`,
  },
  {
    title: "Velox Agency",
    text: "Agency website with scroll animation in GSAP.",
    image: velox,
    live: `${pages}/Velox---Digital-Agency/`,
    code: `${gh}/Velox---Digital-Agency`,
  },
  {
    title: "IntelSoft",
    text: "Website for a software company in HTML, CSS and JavaScript.",
    image: intelsoft,
    live: `${pages}/IntelSoft---Digital-Agency/`,
    code: `${gh}/IntelSoft---Digital-Agency`,
  },
  {
    title: "IntelStore",
    text: "Multi-page online store with a responsive layout.",
    image: intelstore,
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

import React from "react";
import reactImg from "../assets/images/reactJs.png";
import reduxToolkit from "../assets/images/redux.png";
import js from "../assets/images/js.png";
import tailwindCss from "../assets/images/tailwind.webp";
import bootstrap from "../assets/images/bootstrap.png";
import css from "../assets/images/css-3.png";
import HTML from "../assets/images/HTML.png";
import git from "../assets/images/git.png";
import github from "../assets/images/github (1).png";
import gsapicon from "../assets/images/gsap (2).webp";
import firebase from "../assets/images/firebase (2).png";

import {
  SiExpress,
  SiGraphql,
  SiMongodb,
  SiNodedotjs,
  SiPrisma,
  SiReactrouter,
  SiShopify,
} from "react-icons/si";

const groups = [
  {
    title: "LANGUAGES & FRONTEND",
    items: [
      { name: "REACT JS", image: reactImg },
      { name: "JAVASCRIPT", image: js },
      { name: "HTML", image: HTML },
      { name: "CSS", image: css },
      { name: "TAILWIND CSS", image: tailwindCss },
      { name: "BOOTSTRAP", image: bootstrap },
      { name: "REDUX TOOLKIT", image: reduxToolkit },
      { name: "GSAP", image: gsapicon },
    ],
  },
  {
    title: "SHOPIFY APP DEVELOPMENT",
    items: [
      { name: "SHOPIFY APPS", Icon: SiShopify, color: "#95bf47" },
      { name: "GRAPHQL", Icon: SiGraphql, color: "#e535ab" },
      { name: "REACT ROUTER", Icon: SiReactrouter, color: "#f44250" },
      { name: "PRISMA ORM", Icon: SiPrisma, color: "#ffffff" },
    ],
    tags: [
      "Theme App Extensions",
      "Admin UI Extensions",
      "Admin GraphQL API",
      "Storefront GraphQL API",
      "Polaris Web Components",
      "Webhooks",
    ],
  },
  {
    title: "BACKEND & DATABASES",
    items: [
      { name: "NODE JS", Icon: SiNodedotjs, color: "#5fa04e" },
      { name: "EXPRESS JS", Icon: SiExpress, color: "#ffffff" },
      { name: "MONGODB", Icon: SiMongodb, color: "#47a248" },
      { name: "FIREBASE", image: firebase },
    ],
    tags: ["REST APIs", "SQL Databases", "JWT Authentication", "Supabase"],
  },
  {
    title: "TOOLS",
    items: [
      { name: "GIT", image: git },
      { name: "GITHUB", image: github },
    ],
  },
];

export default function Skills() {
  return (
    <div className="w-full py-[30px] pt-[8rem] px-[10px]">
      <div id="skills" className="max-w-[1100px] mx-auto text-center">
        <h2 className="text-4xl lg:text-5xl font-bold text-white mb-10">
          SKILLS
        </h2>

        {groups.map((group) => (
          <div key={group.title} className="mt-12 first-of-type:mt-0">
            <h3 className="text-lg md:text-2xl font-bold text-white mb-6">
              {group.title}
            </h3>
            <div className="flex flex-wrap justify-center gap-3 md:gap-5 max-w-[880px] mx-auto">
              {group.items.map(({ name, image, Icon, color }, index) => (
                <div
                  key={name}
                  data-reveal
                  style={{ animationDelay: `${(index % 4) * 0.1}s` }}
                  className="skill-box w-[calc(50%-0.4rem)] sm:w-[180px] lg:w-[200px] flex flex-col items-center justify-center gap-4 rounded-2xl p-6 bg-[#1a1f2b]/70 border border-[#0092ca]/20 hover:border-[#0092ca] transition duration-300 hover:-translate-y-1"
                >
                  {Icon ? (
                    <Icon className="w-16 h-16" style={{ color }} aria-hidden />
                  ) : (
                    <img src={image} alt="" className="w-16 h-16 object-contain" />
                  )}
                  <p className="text-sm md:text-base font-semibold text-white">
                    {name}
                  </p>
                </div>
              ))}
            </div>
            {group.tags && (
              <ul
                data-reveal
                className="mt-5 flex flex-wrap justify-center gap-2 max-w-[860px] mx-auto"
              >
                {group.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full px-4 py-2 text-sm text-gray-200 border border-[#0092ca]/30 bg-[#0092ca]/10 transition-colors duration-300 hover:bg-[#0092ca]/30"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

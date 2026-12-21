import React from "react";

const jobs = [
  {
    role: "Shopify App Developer Intern",
    company: "Mean3 (Pvt) Limited",
    period: "Apr 2026 – Jul 2026",
    points: [
      "Built multiple Shopify apps from scratch, including a collection sorter and a product reviews app.",
      "Developed theme app extensions and admin UI extensions.",
      "Worked with the Admin GraphQL API, Storefront GraphQL API and webhooks.",
      "Used React Router v7, Polaris web components, Prisma ORM and SQL databases.",
    ],
  },
  {
    role: "Frontend Developer Intern",
    company: "UMW Media",
    period: "2 months · 2025",
    points: [
      "Built responsive UI sections using React, HTML, CSS and JavaScript.",
      "Helped implement new features and fix UI issues in existing websites.",
      "Worked with senior developers to ensure designs worked across different devices.",
    ],
  },
];

export default function Experience() {
  return (
    <div className="w-full py-[30px] pt-[8rem] px-[10px]">
      <div
        id="experience"
        className="max-w-[1100px] flex flex-col items-center mx-auto px-[10px]"
      >
        <h2 className="text-4xl lg:text-5xl font-bold text-white mb-10">
          EXPERIENCE
        </h2>
        <div className="w-full flex flex-wrap justify-center gap-5">
          {jobs.map((job) => (
            <div
              key={job.company}
              data-reveal
              className="w-full lg:w-[45%] rounded-2xl p-6 bg-[#1a1f2b]/80 backdrop-blur-lg border border-[#0092ca]/20 hover:border-[#0092ca] transition-transform transform hover:scale-105 duration-500 text-white"
            >
              <h3 className="text-xl font-semibold mb-2">{job.role}</h3>
              <p className="text-[#0092ca] font-medium">{job.company}</p>
              <p className="text-sm text-gray-300 mb-4">{job.period}</p>
              <ul className="list-disc pl-5 text-sm text-gray-300">
                {job.points.map((point) => (
                  <li key={point} className="mb-2">
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

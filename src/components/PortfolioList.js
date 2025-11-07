// src/components/PortfolioList.js
import React from "react";
import { Link } from "react-router-dom";

const dummyPortfolios = [
  {
    id: 1,
    name: "Fitsumkal",
    image: "/images/fitsumkal.jpg",
    skills: ["React", "Tailwind CSS", "JavaScript"],
    description:
      "Frontend Developer passionate about crafting responsive and modern web interfaces.",
  },
  {
    id: 2,
    name: "Yonas",
    image: "/images/yonas.jpg",
    skills: ["Next.js", "Node.js", "MongoDB"],
    description:
      "Full Stack Developer who loves building fast, secure, and scalable web applications.",
  },
  {
    id: 3,
    name: "Hewan",
    image: "/images/hewan.jpg",
    skills: ["UI/UX", "Figma", "Prototyping"],
    description:
      "Creative Designer focused on delivering beautiful and user-friendly digital experiences.",
  },
];

export default function PortfolioList() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <h1 className="text-4xl font-bold text-center mb-8 text-gray-800">
        Portfolio Showcase
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {dummyPortfolios.map((portfolio) => (
          <Link
            key={portfolio.id}
            to={`/portfolio/${portfolio.id}`}
            className="block bg-white rounded-lg shadow hover:shadow-lg transition overflow-hidden"
          >
            {/* Image */}
            <div className="w-full h-56">
              <img
                src={portfolio.image}
                alt={portfolio.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Text Content */}
            <div className="p-4">
              <h2 className="text-xl font-bold mb-2">{portfolio.name}</h2>
              <p className="text-gray-600 text-sm">{portfolio.description}</p>
              <div className="flex flex-wrap gap-2 mt-2">
                {portfolio.skills.map((skill, index) => (
                  <span
                    key={index}
                    className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

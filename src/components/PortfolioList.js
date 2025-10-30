// src/components/PortfolioList.js
import React from "react";
import PortfolioCard from "./PortfolioCard";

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
          <PortfolioCard key={portfolio.id} portfolio={portfolio} />
        ))}
      </div>
    </div>
  );
}

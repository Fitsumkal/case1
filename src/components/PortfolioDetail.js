// src/components/PortfolioDetail.js
import React from "react";
import { useParams, Link } from "react-router-dom";

const dummyPortfolios = [
  {
    id: 1,
    name: "Fitsumkal",
    image: "/images/fitsumkal.jpg",
    skills: ["React", "Tailwind CSS", "JavaScript"],
    description:
      "Frontend Developer passionate about crafting responsive and modern web interfaces.",
    projects: ["Portfolio Website", "Todo App"],
  },
  {
    id: 2,
    name: "Yonas",
    image: "/images/yonas.jpg",
    skills: ["Next.js", "Node.js", "MongoDB"],
    description:
      "Full Stack Developer who loves building fast, secure, and scalable web applications.",
    projects: ["E-commerce App", "Blog Platform"],
  },
  {
    id: 3,
    name: "Hewan",
    image: "/images/hewan.jpg",
    skills: ["UI/UX", "Figma", "Prototyping"],
    description:
      "Creative Designer focused on delivering beautiful and user-friendly digital experiences.",
    projects: ["Portfolio Design", "Mobile App Prototype"],
  },
];

export default function PortfolioDetail() {
  const { id } = useParams();
  const portfolio = dummyPortfolios.find((p) => p.id === parseInt(id));

  if (!portfolio)
    return <p className="text-center mt-10 text-gray-600">Portfolio not found.</p>;

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white rounded-lg shadow mt-10">
      <Link
        to="/"
        className="text-blue-500 hover:underline mb-4 inline-block"
      >
        &larr; Back to Home
      </Link>

      {/* Portfolio Image */}
      <div className="w-48 h-48 mx-auto mb-4">
        <img
          src={portfolio.image}
          alt={portfolio.name}
          className="w-full h-full object-cover rounded-full"
        />
      </div>

      <h1 className="text-3xl font-bold mb-2 text-center">{portfolio.name}</h1>
      <p className="text-gray-600 mb-6 text-center">{portfolio.description}</p>

      <h2 className="text-xl font-semibold mb-2">Skills</h2>
      <div className="flex flex-wrap gap-2 mb-6">
        {portfolio.skills.map((skill, index) => (
          <span
            key={index}
            className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-sm"
          >
            {skill}
          </span>
        ))}
      </div>

      <h2 className="text-xl font-semibold mb-2">Projects</h2>
      <ul className="list-disc list-inside mb-4">
        {portfolio.projects.map((project, index) => (
          <li key={index}>{project}</li>
        ))}
      </ul>
    </div>
  );
}

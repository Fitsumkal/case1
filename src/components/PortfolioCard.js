// src/components/PortfolioCard.js
import React from "react";
import { Link } from "react-router-dom";

export default function PortfolioCard({ portfolio }) {
  return (
    <div className="bg-white shadow-lg rounded-2xl p-6 hover:shadow-2xl transition duration-300">
      <img
        src={portfolio.image}
        alt={portfolio.name}
        className="w-32 h-32 mx-auto rounded-full object-cover mb-4"
      />
      <h2 className="text-xl font-bold text-center mb-2">{portfolio.name}</h2>
      <p className="text-gray-600 text-center mb-4">{portfolio.description}</p>
      <div className="flex flex-wrap justify-center gap-2 mb-4">
        {portfolio.skills.map((skill, index) => (
          <span
            key={index}
            className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-sm"
          >
            {skill}
          </span>
        ))}
      </div>
      <div className="text-center">
        <Link
          to={`/portfolio/${portfolio.id}`}
          className="text-blue-600 font-semibold hover:underline"
        >
          View Details →
        </Link>
      </div>
    </div>
  );
}

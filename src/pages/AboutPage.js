import React from "react";

function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-8">
      <div className="max-w-2xl text-center bg-white shadow-lg rounded-2xl p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">About Me</h1>
        <p className="text-gray-600 leading-relaxed mb-6">
          Hi, I'm <strong>Fitsum Kal Dagnachew</strong> — a passionate developer who loves
          building creative and user-friendly web applications. I enjoy turning
          ideas into interactive experiences through clean code and design.
        </p>

        <a
          href="/cv/FitsumKal-Resume.pdf"
          download
          className="inline-block bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Download CV
        </a>
      </div>
    </div>
  );
}

export default AboutPage;

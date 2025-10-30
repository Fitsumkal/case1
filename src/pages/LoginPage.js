// src/pages/LoginPage.js
import React, { useState } from "react";
import { Link } from "react-router-dom"; // ✅ import Link

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    setMessage(`✅ Logged in as ${email}`);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <form
        className="bg-white p-8 rounded-lg shadow-md w-96"
        onSubmit={handleLogin}
      >
        <h2 className="text-2xl font-bold mb-4 text-center">Login</h2>

        <input
          type="email"
          placeholder="Email"
          className="w-full mb-3 border p-2 rounded"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full mb-3 border p-2 rounded"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button
          type="submit"
          className="w-full bg-green-600 text-white p-2 rounded hover:bg-green-700"
        >
          Login
        </button>

        {message && <p className="text-center mt-3">{message}</p>}

        {/* ✅ Add "Back to Home" link */}
        <div className="text-center mt-4">
          <Link
            to="/"
            className="text-blue-600 hover:underline text-sm"
          >
            ← Back to Home
          </Link>
        </div>
      </form>
    </div>
  );
}

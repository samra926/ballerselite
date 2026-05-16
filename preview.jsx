"use client";

import { useState } from "react";

export default function BallersElite() {
  const [name, setName] = useState("");
  const [position, setPosition] = useState("Striker");
  const [rating, setRating] = useState(null);
  const [label, setLabel] = useState("");
  const [loading, setLoading] = useState(false);

  const generateRating = () => {
    setLoading(true);

    setTimeout(() => {
      const base = Math.random() * 4 + 5; // 5.0 - 9.0 range
      const final = Math.round(base * 10) / 10;

      let playerLabel = "";

      if (final >= 8.5) playerLabel = "Elite Prospect ⚽";
      else if (final >= 7.5) playerLabel = "Semi-Pro Prospect ⚽";
      else if (final >= 6.5) playerLabel = "Academy Level Player";
      else playerLabel = "Grassroots Player";

      setRating(final);
      setLabel(playerLabel);
      setLoading(false);
    }, 1000);
  };

  const shareResult = async () => {
    const text = `I just got rated ${rating}/10 (${label}) on BallersElite ⚽`;

    if (navigator.share) {
      await navigator.share({
        title: "BallersElite",
        text,
      });
    } else {
      navigator.clipboard.writeText(text);
      alert("Copied to clipboard!");
    }
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-6">

      <h1 className="text-4xl font-bold mb-2">BallersElite ⚽</h1>

      <p className="text-gray-400 mb-6 text-center">
        Get your AI football rating in seconds
      </p>

      {!rating && (
        <div className="w-full max-w-md space-y-4">

          <input
            className="w-full p-3 rounded bg-gray-800"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <select
            className="w-full p-3 rounded bg-gray-800"
            value={position}
            onChange={(e) => setPosition(e.target.value)}
          >
            <option>Striker</option>
            <option>Midfielder</option>
            <option>Defender</option>
            <option>Goalkeeper</option>
          </select>

          <button
            onClick={generateRating}
            className="w-full bg-green-500 p-3 rounded font-bold"
          >
            {loading ? "Calculating..." : "Get Rated"}
          </button>

        </div>
      )}

      {rating && (
        <div className="text-center mt-6">

          <div className="text-5xl font-bold mb-2">
            {rating}/10
          </div>

          <div className="text-2xl text-green-400 mb-4">
            {label}
          </div>

          <p className="text-gray-400 mb-6">
            {name || "Player"}, this reflects your football level.
          </p>

          <div className="space-y-3 w-full max-w-md">

            <button
              onClick={shareResult}
              className="w-full bg-blue-500 p-3 rounded font-bold"
            >
              Share Result
            </button>

            <button
              onClick={() => setRating(null)}
              className="w-full bg-gray-700 p-3 rounded"
            >
              Try Again
            </button>

          </div>

        </div>
      )}

    </div>
  );
}
import React, { useRef, useState, useEffect } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import bear from "./assets/bear.gif";
import YesPage from "./YesPage";
import loveSong from "./assets/perfect.mp3";
import bear2 from "./assets/bear2.gif";

export default function App() {
  const noRef = useRef(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const audioRef = useRef(null);

  const navigate = useNavigate();

  const handleYes = () => navigate("/yes");
  const handleNo = () => window.alert("NO clicked – placeholder popup 💔");

  // Autoplay fix: unmute after first click
  const handleFirstClick = () => {
    if (audioRef.current) {
      audioRef.current.volume = 0.7;
      audioRef.current.play();
    }
  };

  // No button dodge effect
  useEffect(() => {
    const img = new Image();
    img.src = bear2;

    const handleMouseMove = (e) => {
      if (!noRef.current) return;

      const rect = noRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const dx = e.clientX - centerX;
      const dy = e.clientY - centerY;
      const distance = Math.sqrt(dx * dx + dy * dy);

      const dangerRadius = 100;
      if (distance < dangerRadius) {
        const strength = 150;
        setOffset({
          x: (-dx / distance) * strength,
          y: (-dy / distance) * strength,
        });
      } else {
        setOffset({ x: 0, y: 0 });
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    // Outer div handles first click for autoplay
    <div onClick={handleFirstClick} className="min-h-screen">
      {/* Audio outside Routes → continuous across pages */}
      <audio ref={audioRef} src={loveSong} loop />

      <Routes>
        <Route
          path="/"
          element={
            <div className="min-h-screen flex items-center justify-center bg-pink-100 relative overflow-hidden">
              {/* Heart background */}
              <div className="absolute inset-0 flex items-center justify-center opacity-20">
                <div className="w-96 h-96 bg-red-400 rotate-45 relative">
                  <div className="w-96 h-96 bg-red-400 rounded-full absolute -top-48 left-0" />
                  <div className="w-96 h-96 bg-red-400 rounded-full absolute top-0 -left-48" />
                </div>
              </div>

              <div className="relative z-10 bg-white/80 backdrop-blur-sm p-10 rounded-2xl shadow-xl text-center">
                <img src={bear} alt="Cute bear" className="mx-auto mb-6 w-40" />

                <h1 className="text-3xl font-bold text-pink-700 mb-8">
                  Gayatri Pingle will you be my valentine 💕
                </h1>

                <div className="flex gap-6 justify-center relative">
                  <button
                    onClick={handleYes}
                    className="px-6 py-3 rounded-xl bg-pink-600 text-white font-semibold hover:bg-pink-700 transition"
                  >
                    Yes
                  </button>

                  <button
                    ref={noRef}
                    onClick={handleNo}
                    style={{
                      transform: `translate(${offset.x}px, ${offset.y}px)`,
                      transition: "transform 0.15s ease-out",
                    }}
                    className="px-6 py-3 rounded-xl bg-gray-300 text-gray-800 font-semibold"
                  >
                    No
                  </button>
                </div>
              </div>
            </div>
          }
        />

        <Route path="/yes" element={<YesPage />} />
      </Routes>
    </div>
  );
}

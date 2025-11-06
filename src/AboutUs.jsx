import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Sparkles, Rocket, Users, Brain } from "lucide-react";
import Background3D from "./universalbg"; // ✅ using same landing page background

export default function AboutUs() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-black text-white">
      {/* 🌌 Cinematic Full-Page 3D Star Background */}
      <Background3D isAccelerating={false} brightnessMultiplier={2.0} starSize={0.05} starDensity={15000} />

      {/* Overlay for soft readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0b0b15]/50 to-black/90 pointer-events-none" />

      {/* ===== PAGE CONTENT ===== */}
      <div className="relative z-10 flex flex-col items-center text-center px-8 py-20 min-h-screen">
        {/* TITLE */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-6xl font-extrabold mb-6 bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent drop-shadow-lg"
        >
          About <span className="text-white">Auralis</span>
        </motion.h1>

        {/* INTRO */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-gray-200 text-lg leading-relaxed mb-12 max-w-3xl"
        >
          Welcome to{" "}
          <span className="text-purple-400 font-semibold">Auralis</span> — 
          where imagination merges with artificial intelligence. We create evolving cinematic 
          universes that move like thought — vast, immersive, and alive.
        </motion.p>

        {/* FEATURES */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 mb-16">
          {[
            {
              icon: Sparkles,
              title: "AI-Driven Narratives",
              desc: "Stories that adapt dynamically to emotion and interaction.",
              color: "text-purple-400",
            },
            {
              icon: Rocket,
              title: "Cinematic 3D Worlds",
              desc: "Fluid storytelling experiences powered by immersive visuals.",
              color: "text-blue-400",
            },
            {
              icon: Users,
              title: "Empowering Creators",
              desc: "Built for dreamers, storytellers, and artists who imagine beyond limits.",
              color: "text-pink-400",
            },
          ].map(({ icon: Icon, title, desc, color }, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
              className="bg-white/10 p-6 rounded-2xl shadow-lg backdrop-blur-md border border-white/10 hover:bg-white/15 transition"
            >
              <Icon className={`mx-auto ${color} mb-3`} size={38} />
              <h3 className="text-lg font-semibold mb-2">{title}</h3>
              <p className="text-sm text-gray-300">{desc}</p>
            </motion.div>
          ))}
        </div>

        {/* OUR VISION */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-2xl font-bold mb-4 flex items-center justify-center gap-2">
            <Brain className="text-purple-400" /> Our Vision
          </h2>
          <p className="text-gray-300 leading-relaxed">
            We believe creativity should flow endlessly — powered by intelligence and emotion.
            <br />
            Auralis transforms storytelling into a living, breathing cinematic experience.
          </p>
        </motion.div>

        {/* OUR TEAM */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="w-full max-w-6xl mt-10 mb-24"
        >
          <h2 className="text-3xl font-bold mb-10 bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
            Our Team
          </h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 justify-items-center">
            {["Mukul Singla", "Shivam Jindal", "Krish Bajaj", "Rahul Goyal", "Shehjeet Singh"].map(
              (name, i) => (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.08, rotate: 1 }}
                  transition={{ type: "spring", stiffness: 200, damping: 10 }}
                  className="bg-white/10 border border-white/10 backdrop-blur-md rounded-2xl px-5 py-8 shadow-xl hover:shadow-purple-500/20 transition"
                >
                  <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 shadow-lg flex items-center justify-center text-2xl font-bold">
                    {name.charAt(0)}
                  </div>
                  <h3 className="text-lg font-semibold text-gray-100">{name}</h3>
                  <p className="text-xs text-gray-400 mt-1">Team Member</p>
                </motion.div>
              )
            )}
          </div>
        </motion.div>

        {/* BACK BUTTON */}
        <motion.div whileHover={{ scale: 1.05 }}>
          <Link
            to="/experience"
            className="inline-block px-8 py-3 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 text-white font-semibold shadow-lg hover:shadow-purple-500/30 transition-all duration-300"
          >
            Explore Auralis 
          </Link>
        </motion.div>
      </div>
    </div>
  );
}

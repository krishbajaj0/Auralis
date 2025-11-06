import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Background3D from "./Background3D";

export default function LandingPage() {
  const [isAccelerating, setIsAccelerating] = useState(false);
  const [hideUI, setHideUI] = useState(false);

  const handleStart = () => setIsAccelerating(true);

  return (
    <div className="fixed inset-0 flex items-center justify-center text-white overflow-hidden bg-black">
      {/* Animated 3D Background */}
      <Background3D
        isAccelerating={isAccelerating}
        onFlashStart={() => setHideUI(true)}
      />

      {/* Hero Content */}
      <AnimatePresence>
        {!hideUI && (
          <motion.div
            className="relative z-10 flex flex-col items-center justify-center text-center px-6 max-w-3xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 1 }}
          >
            {/* Title */}
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2 }}
              className="text-6xl md:text-7xl font-extrabold tracking-wide bg-gradient-to-r from-cyan-400 via-fuchsia-400 to-purple-600 bg-clip-text text-transparent drop-shadow-[0_0_35px_rgba(0,255,255,0.35)]"
            >
              Auralis
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.6 }}
              className="mt-6 text-lg md:text-xl text-gray-300 leading-relaxed"
            >
              Experience stories born from your emotions. Explore the{" "}
              <span className="text-fuchsia-400 font-semibold">
                infinite cosmos
              </span>{" "}
              of imagination.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 2 }}
              className="mt-12 flex gap-6"
            >
              {/* Start Button */}
              <motion.button
                onClick={handleStart}
                whileHover={{
                  scale: 1.1,
                  boxShadow: "0 0 45px #00ffff70",
                }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 text-lg rounded-2xl font-semibold tracking-wide 
                  bg-gradient-to-r from-cyan-400 via-fuchsia-400 to-purple-500 
                  shadow-[0_0_25px_#00ffff60] hover:shadow-[0_0_35px_#00ffff90]
                  transition-all duration-300 backdrop-blur-sm"
              >
                Start Experience
              </motion.button>

              {/* Learn More Button */}
              <motion.button
                whileHover={{
                  scale: 1.08,
                  boxShadow: "0 0 35px #c77dff60",
                  backgroundColor: "rgba(199, 125, 255, 0.08)",
                }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 text-lg rounded-2xl border border-fuchsia-400/60 
                  text-fuchsia-300 hover:text-fuchsia-200 transition-all duration-300"
              >
                Learn More
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Subtle Ambient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0a0a2a]/60 to-black/90 pointer-events-none" />
    </div>
  );
}

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { Mic, Pause, Play, Save, Edit3 } from "lucide-react";
import { emotionTheme } from "./theme";
import { v4 as uuid } from "uuid";
import Background3D from "./Background3D";

export default function ExperiencePage() {
  const [emotion, setEmotion] = useState("love");
  const [story, setStory] = useState({
    title: "The Journey Within",
    body:
      "Every feeling tells a story. Let your mood guide this one... \n\nAs you breathe into the current moment, the world rearranges itself around the tone of your heart — warm hues if you are joyful, cool blues if you are still, and a thousand tiny lights that whisper new directions.But what’s odd about all this isn’t just the evidence. It’s our collective response. More than half of Americans, not to mention millions or even billions of people around the world, believe that UFOs probably confirm the existence of intelligent alien life. Yet, most of us probably don’t think much about secret Pentagon programmes or impossible craft. Isn’t that strange? At this point in a Hollywood movie, riots would be tearing through cities. Governments would be teetering on the brink of collapse. It’s why the Men in Black erase the memories of anyone who even glimpses an alien. Popular culture (and common sense) make it seem obvious that the apparent discovery of aliens, let alone a conspiracy to hide their existence, should lead to mass panic.",
  });
  const [displayedText, setDisplayedText] = useState("");
  const [typingDone, setTypingDone] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [manualMode, setManualMode] = useState(false);
  const [manualInput, setManualInput] = useState("");
  const [voiceEnabled, setVoiceEnabled] = useState(false);
  const [userInput, setUserInput] = useState("");
  const [isSaved, setIsSaved] = useState(false);
  const idxRef = useRef(0);
  const speedRef = useRef(30);

  const theme = emotionTheme[emotion] || emotionTheme.neutral;

  // 🎨 Scrollbar color updates with emotion
  useEffect(() => {
    document.documentElement.style.setProperty("--scroll-start", theme.gradient[0]);
    document.documentElement.style.setProperty("--scroll-end", theme.gradient[1]);
  }, [theme]);

  // 🖋 Typing effect
  useEffect(() => {
    if (typingDone || isPaused) return;
    if (idxRef.current >= story.body.length) {
      setTypingDone(true);
      return;
    }
    const t = setTimeout(() => {
      setDisplayedText((p) => p + story.body[idxRef.current]);
      idxRef.current += 1;
    }, speedRef.current);
    return () => clearTimeout(t);
  }, [displayedText, isPaused, story.body, typingDone]);

  // reset when story changes
  useEffect(() => {
    setDisplayedText("");
    idxRef.current = 0;
    setTypingDone(false);
  }, [story.body]);

  const handleSave = () => {
    const stored = JSON.parse(localStorage.getItem("storyverse_stories")) || [];
    const newStory = {
      id: uuid(),
      title: story.title,
      body: displayedText,
      emotion,
      userPrompt: userInput,
      date: new Date().toISOString(),
    };
    localStorage.setItem("storyverse_stories", JSON.stringify([newStory, ...stored]));
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  const quickSet = (e) => setEmotion(e);

  return (
    <div className="relative min-h-screen w-full overflow-hidden text-white font-sans">
      {/* 🎆 Cinematic gradient overlay */}
      <motion.div
        className="absolute inset-0 z-0"
        animate={{
          background: `radial-gradient(circle at 30% 50%, ${theme.gradient[0]}, ${theme.gradient[1]}, #000)`,
        }}
        transition={{ duration: 2, ease: "easeInOut" }}
      />

      {/* 🪩 3D Background (unchanged) */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-80">
        <Background3D currentAccent={theme.accent} triggerKey={emotion} />
      </div>

      {/* 🌌 Header */}
      <header className="fixed top-0 left-0 w-full bg-black/30 backdrop-blur-xl border-b border-white/10 z-40">
        <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
          <Link to="/" className="text-lg font-bold" style={{ color: theme.accent }}>
            🌌 Auralis
          </Link>
          <nav className="flex gap-6 items-center text-sm">
            {["Home", "Blogs", "About", "Profile"].map((link) => (
              <Link key={link} to={`/${link.toLowerCase()}`} className="hover:text-cyan-200 transition">
                {link}
              </Link>
            ))}
          </nav>
        </div>
      </header>

      {/* 🎭 Emotion Selector */}
      <div className="fixed left-6 top-24 z-30 flex flex-col gap-3">
        {Object.keys(emotionTheme).map((e) => (
          <button
            key={e}
            onClick={() => quickSet(e)}
            className={`px-3 py-2 rounded-lg text-sm font-semibold capitalize transition ${
              e === emotion
                ? "ring-2 ring-white/40 bg-white/20"
                : "bg-black/40 hover:bg-black/60"
            }`}
          >
            {e}
          </button>
        ))}
      </div>

      {/* 📖 Story Section */}
      <main className="flex items-center justify-center min-h-screen px-6 relative z-20">
        <article className="max-w-2xl w-full">
          <motion.section
            key={emotion}
            className="backdrop-blur-xl rounded-3xl border border-white/10 p-8 shadow-2xl overflow-hidden"
            style={{
              backgroundColor: "rgba(0,0,0,0.45)",
              boxShadow: `0 0 40px ${theme.accent}33`,
            }}
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            {/* Pause Button */}
            <div className="absolute top-4 right-4 flex items-center gap-3 z-30">
              <button
                onClick={() => setIsPaused((p) => !p)}
                className="bg-white/10 hover:bg-white/20 px-3 py-2 rounded-xl flex items-center gap-2"
              >
                {isPaused ? <Play size={16} /> : <Pause size={16} />}
                <span className="text-sm ml-1">{isPaused ? "Resume" : "Pause"}</span>
              </button>
            </div>

            <h1 className="text-3xl font-bold text-center mb-4" style={{ color: theme.text }}>
              {story.title}
            </h1>

            {/* ✨ Story Text with custom scrollbar */}
            <div
              className="text-lg leading-relaxed whitespace-pre-wrap overflow-y-auto pr-4"
              style={{
                maxHeight: "54vh",
                color: theme.text,
                scrollbarColor: `${theme.gradient[0]} rgba(255,255,255,0.05)`,
              }}
            >
              {displayedText}
              {!typingDone && <span className="inline-block animate-pulse ml-1">▌</span>}
            </div>

            {/* Save Button */}
            <div className="mt-6 flex justify-center gap-4">
              {typingDone ? (
                <button
                  onClick={handleSave}
                  className="px-4 py-2 rounded-xl font-semibold flex items-center gap-2 transition"
                  style={{
                    backgroundColor: theme.buttonBg,
                    color: theme.buttonText,
                    boxShadow: `0 0 15px ${theme.accent}88`,
                  }}
                >
                  <Save size={16} /> Save Story
                </button>
              ) : (
                <div className="text-sm text-white/70 italic">
                  Story is playing — save will appear when it ends.
                </div>
              )}
            </div>

            {isSaved && (
              <div className="mt-4 text-center font-semibold" style={{ color: theme.accent }}>
                ✅ Story Saved Globally
              </div>
            )}
          </motion.section>

          {/* ✍️ Input Controls */}
          <div className="mt-6 flex items-center gap-4 justify-center">
            <div className="flex items-center gap-3 bg-black/40 px-4 py-3 rounded-2xl backdrop-blur-md border border-white/10">
              <button
                onClick={() => setVoiceEnabled((v) => !v)}
                className="px-3 py-2 rounded-lg"
                style={{
                  backgroundColor: voiceEnabled ? theme.buttonBg : "rgba(255,255,255,0.1)",
                  color: voiceEnabled ? theme.buttonText : "#FFFFFFCC",
                }}
              >
                <Mic size={16} />
              </button>

              <button
                onClick={() => setManualMode(true)}
                className="px-3 py-2 rounded-lg"
                style={{ backgroundColor: "rgba(255,255,255,0.1)", color: "#FFF" }}
              >
                <Edit3 size={16} />
              </button>

              <input
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                placeholder="What do you want next in your story?"
                className="bg-white/10 px-3 py-2 rounded-lg w-96 text-white outline-none focus:ring-2"
                style={{ borderColor: theme.accent }}
              />

              <button
                onClick={() => {
                  if (!userInput.trim()) return;
                  setStory((s) => ({ ...s, body: s.body + "\n\n" + userInput }));
                  setUserInput("");
                  setDisplayedText("");
                  idxRef.current = 0;
                  setTypingDone(false);
                }}
                className="px-4 py-2 rounded-lg font-semibold transition"
                style={{
                  backgroundColor: theme.buttonBg,
                  color: theme.buttonText,
                  boxShadow: `0 0 15px ${theme.accent}66`,
                }}
              >
                Continue
              </button>
            </div>
          </div>
        </article>
      </main>

      {/* 🧠 Manual Emotion Modal */}
      <AnimatePresence>
        {manualMode && (
          <motion.div
            className="fixed inset-0 bg-black/70 flex items-center justify-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-white/10 p-6 rounded-2xl border border-white/20 backdrop-blur-md w-96 text-center"
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
            >
              <h3 className="text-xl font-semibold mb-3">Set Emotion</h3>
              <input
                value={manualInput}
                onChange={(e) => setManualInput(e.target.value)}
                className="w-full p-3 rounded-lg bg-black/30 text-white outline-none"
                placeholder="e.g. happy, sad, love..."
              />
              <div className="flex justify-center gap-4 mt-4">
                <button
                  onClick={() => {
                    if (!manualInput.trim()) return;
                    setEmotion(manualInput.toLowerCase());
                    setManualMode(false);
                  }}
                  className="px-4 py-2 rounded-lg font-semibold"
                  style={{
                    backgroundColor: theme.buttonBg,
                    color: theme.buttonText,
                  }}
                >
                  Apply
                </button>
                <button
                  onClick={() => setManualMode(false)}
                  className="px-4 py-2 bg-white/10 rounded-lg"
                >
                  Cancel
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

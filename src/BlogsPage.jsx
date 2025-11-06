import React, { useEffect, useMemo, useState } from "react";
import Background3D from "./Background3D";
import StoryCard from "./StoryCard";
import { motion } from "framer-motion";

/**
 * BlogsPage
 * - Loads stories from localStorage key "storyverse_stories"
 * - Search & emotion filter
 * - Modal for viewing full story
 */

export default function BlogsPage() {
  const [stories, setStories] = useState([]);
  const [query, setQuery] = useState("");
  const [filterEmotion, setFilterEmotion] = useState("all");
  const [selected, setSelected] = useState(null);

  // Load from localStorage
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("storyverse_stories")) || [];
    const normalized = stored.map((s) => ({
      ...s,
      id: s.id ?? Math.random().toString(36).slice(2, 9),
      date: s.date ?? new Date().toISOString(),
      emotion: s.emotion ?? "neutral",
    }));
    setStories(normalized);
  }, []);

  // Save to localStorage when updated
  useEffect(() => {
    localStorage.setItem("storyverse_stories", JSON.stringify(stories));
  }, [stories]);

  const handleDelete = (id) => {
    const updated = stories.filter((s) => s.id !== id);
    setStories(updated);
  };

  const emotions = useMemo(() => {
    const set = new Set(stories.map((s) => (s.emotion || "neutral").toLowerCase()));
    return ["all", ...Array.from(set)];
  }, [stories]);

  const filtered = stories.filter((s) => {
    const text = (s.title + " " + s.body).toLowerCase();
    const q = query.trim().toLowerCase();
    const matchesQuery = q === "" ? true : text.includes(q);
    const matchesEmotion =
      filterEmotion === "all"
        ? true
        : (s.emotion || "neutral").toLowerCase() === filterEmotion;
    return matchesQuery && matchesEmotion;
  });

  return (
    <div className="relative min-h-screen w-full overflow-hidden text-white font-sans p-8">
      {/* 3D cinematic background */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-80">
        <Background3D />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        <motion.h1
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-bold mb-4 text-cyan-400 drop-shadow-[0_0_15px_#00ffff80]"
        >
          🌍 Global Story Feed
        </motion.h1>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 items-center mb-6">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by title or content..."
            className="flex-1 px-4 py-3 rounded-xl bg-white/10 backdrop-blur-md placeholder-gray-300 outline-none"
          />
          <select
            value={filterEmotion}
            onChange={(e) => setFilterEmotion(e.target.value)}
            className="px-4 py-3 rounded-xl bg-white/10 backdrop-blur-md"
          >
            {emotions.map((em) => (
              <option key={em} value={em}>
                {em === "all"
                  ? "All emotions"
                  : em.charAt(0).toUpperCase() + em.slice(1)}
              </option>
            ))}
          </select>
          <button
            onClick={() => {
              setQuery("");
              setFilterEmotion("all");
            }}
            className="px-4 py-3 rounded-xl bg-white/10 hover:bg-white/20"
          >
            Reset
          </button>
        </div>

        {/* Story grid */}
        {filtered.length === 0 ? (
          <p className="text-center text-gray-400 text-lg">
            No stories found. Save your first one in the Experience page!
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((story) => (
              <StoryCard
                key={story.id}
                story={story}
                onDelete={handleDelete}
                onView={() => setSelected(story)}
              />
            ))}
          </div>
        )}
      </div>

      {/* Modal view */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
          <div
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={() => setSelected(null)}
          />
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="relative z-60 max-w-3xl w-full bg-white/10 rounded-2xl p-6 backdrop-blur-md border border-white/20"
          >
            <div className="flex justify-between items-start gap-4">
              <div>
                <h2 className="text-2xl font-bold text-cyan-400">
                  {selected.title}
                </h2>
                <div className="text-sm text-gray-300 mt-1">
                  <span>{new Date(selected.date).toLocaleString()}</span>{" "}
                  •{" "}
                  <span className="capitalize text-cyan-300">
                    {selected.emotion}
                  </span>
                </div>
              </div>
              <button
                onClick={() => setSelected(null)}
                className="text-gray-200 bg-white/10 px-3 py-1 rounded-lg hover:bg-white/20"
              >
                Close
              </button>
            </div>

            <div className="mt-4 text-gray-100 whitespace-pre-line">
              {selected.body}
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}

















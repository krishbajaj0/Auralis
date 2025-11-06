import React from "react";

export default function StoryCard({ story, onDelete, onView }) {
  return (
    <div className="bg-white/10 p-5 rounded-2xl backdrop-blur-lg border border-white/10 hover:shadow-[0_0_25px_#00ffff40] transition-all">
      <h2 className="text-xl font-semibold mb-2 text-cyan-300">{story.title}</h2>
      <p className="text-gray-300 text-sm mb-3 line-clamp-3">{story.body}</p>
      <div className="flex justify-between items-center text-xs text-gray-400">
        <span>{new Date(story.date).toLocaleString()}</span>
        <span className="capitalize text-cyan-400">{story.emotion}</span>
      </div>
      <div className="flex justify-end gap-3 mt-4">
        <button
          onClick={() => onView && onView(story)}
          className="px-3 py-1 rounded-lg bg-cyan-400 text-black text-sm font-semibold hover:bg-cyan-300"
        >
          View
        </button>
        <button
          onClick={() => onDelete && onDelete(story.id)}
          className="px-3 py-1 rounded-lg bg-red-500 text-white text-sm font-semibold hover:bg-red-400"
        >
          Delete
        </button>
      </div>
    </div>
  );
}

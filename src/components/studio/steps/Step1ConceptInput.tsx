"use client";

import { Sparkles } from "lucide-react";
import { StepActions } from "../StepActions";

export function Step1ConceptInput({
  genre,
  setGenre,
  targetLength,
  setTargetLength,
  seed,
  setSeed,
  onGenerate,
}: {
  genre: string;
  setGenre: (v: string) => void;
  targetLength: string;
  setTargetLength: (v: string) => void;
  seed: string;
  setSeed: (v: string) => void;
  onGenerate: () => void;
}) {
  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold mb-2">1. Concept Input</h2>
      <p className="text-gray-400 mb-8">
        Define the genre, core plot, and character requirements. The AI will
        build a hook-driven micro-drama from this.
      </p>

      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-[#111114] border border-[#27272a] rounded-xl p-6">
            <label className="block text-sm font-semibold text-gray-300 mb-2 uppercase tracking-wide">
              Genre
            </label>
            <select
              className="w-full bg-[#050505] border border-[#27272a] text-white rounded-lg p-3 outline-none focus:border-[#818cf8]"
              value={genre}
              onChange={(e) => setGenre(e.target.value)}
            >
              <option>Cyberpunk / Sci-Fi</option>
              <option>Fantasy Romance</option>
              <option>High School Drama</option>
              <option>Action Thriller</option>
            </select>
          </div>

          <div className="bg-[#111114] border border-[#27272a] rounded-xl p-6">
            <label className="block text-sm font-semibold text-gray-300 mb-2 uppercase tracking-wide">
              Target Length
            </label>
            <select
              className="w-full bg-[#050505] border border-[#27272a] text-white rounded-lg p-3 outline-none focus:border-[#818cf8]"
              value={targetLength}
              onChange={(e) => setTargetLength(e.target.value)}
            >
              <option>60 Seconds (1 Part)</option>
              <option>90 Seconds (Micro-Episode)</option>
              <option>180 Seconds (Extended)</option>
            </select>
          </div>
        </div>

        <div className="bg-[#111114] border border-[#27272a] rounded-xl p-6">
          <label className="block text-sm font-semibold text-[#34d399] mb-2 uppercase tracking-wide">
            Story Seed &amp; Prompt
          </label>
          <textarea
            className="w-full bg-[#050505] border border-[#27272a] text-gray-200 rounded-2xl p-5 h-36 outline-none focus:border-[#818cf8] resize-none text-[15px] leading-relaxed placeholder:text-gray-500"
            placeholder="Enter your idea here..."
            value={seed}
            onChange={(e) => setSeed(e.target.value)}
          />
        </div>
      </div>

      <StepActions
        onNext={onGenerate}
        nextLabel="Generate Script"
        showBack={false}
        nextIcon={<Sparkles className="w-4 h-4" />}
      />
    </div>
  );
}


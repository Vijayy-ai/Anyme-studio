"use client";

import {
  CheckCircle2,
  CloudUpload,
  Download,
  Heart,
  MessageCircle,
  PlayCircle,
  Share2,
} from "lucide-react";
import { StepActions } from "../StepActions";

export function Step6FinalAssembly({ onBack }: { onBack: () => void }) {
  return (
    <div className="w-full max-w-4xl mx-auto flex flex-col items-center text-center">
      <div className="mb-6">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#34d399]/20 text-[#34d399] mb-4">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <h2 className="text-3xl font-bold mb-2">Video Ready for AnyMe App</h2>
        <p className="text-gray-400 max-w-lg">
          Pipeline complete. 100% generated in-house. Zero external API costs.
        </p>
      </div>

      <div className="w-[300px] h-[580px] bg-black border-[8px] border-gray-800 rounded-[2.5rem] relative shadow-2xl overflow-hidden flex flex-col">
        <div className="absolute top-0 inset-x-0 h-6 bg-gray-800 rounded-b-xl w-32 mx-auto z-20" />
        <div className="flex-1 bg-gradient-to-b from-[#818cf8]/20 to-[#050505] relative flex items-center justify-center">
          <button
            type="button"
            className="text-white/50 hover:text-white cursor-pointer transition-colors shadow-lg rounded-full"
            aria-label="Play demo"
          >
            <PlayCircle className="w-12 h-12" />
          </button>

          <div className="absolute bottom-4 left-4 right-4 text-left z-10">
            <h4 className="font-bold text-white text-lg drop-shadow-md">Neon Haveli</h4>
            <p className="text-xs text-gray-300 drop-shadow-md">Episode 1 - AnyMe Originals</p>
          </div>
          <div className="absolute right-4 bottom-12 flex flex-col gap-4 text-white z-10">
            <Heart className="w-5 h-5 drop-shadow-md" />
            <MessageCircle className="w-5 h-5 drop-shadow-md" />
            <Share2 className="w-5 h-5 drop-shadow-md" />
          </div>
        </div>
      </div>

      <div className="mt-8 flex gap-4 justify-center flex-wrap">
        <button
          type="button"
          className="bg-[#111114] border border-[#27272a] text-white font-bold py-3 px-8 rounded-lg hover:bg-[#27272a] transition-colors flex items-center gap-2"
        >
          <Download className="w-4 h-4" /> Download MP4
        </button>
        <button
          type="button"
          className="bg-[#34d399] text-[#111114] font-bold py-3 px-8 rounded-lg hover:bg-[#34d399]/80 transition-colors flex items-center gap-2"
        >
          <CloudUpload className="w-4 h-4" /> Publish to App
        </button>
      </div>

      <StepActions
        onBack={onBack}
        onNext={() => {}}
        nextLabel=""
        showNext={false}
      />
    </div>
  );
}


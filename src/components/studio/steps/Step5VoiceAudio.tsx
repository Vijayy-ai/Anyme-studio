"use client";

import { Headphones, Mic, Zap } from "lucide-react";
import { StepActions } from "../StepActions";

function WaveformBars({ variant }: { variant: "primary" | "gray" | "accent" }) {
  const color =
    variant === "primary"
      ? "#818cf8"
      : variant === "accent"
        ? "#34d399"
        : "#9ca3af";
  return (
    <div className="h-8 w-full bg-[#27272a] rounded overflow-hidden flex items-center px-1 space-x-1 opacity-70">
      <div className="flex items-end gap-1">
        {[2, 4, 6, 3, 5, 2].map((h, i) => (
          <div key={i} style={{ height: `${h}px`, width: "6px", backgroundColor: color }} className="rounded" />
        ))}
      </div>
      <div className="w-12" />
      <div className="flex items-end gap-1">
        {[2, 4, 2, 4].map((h, i) => (
          <div key={i} style={{ height: `${h}px`, width: "6px", backgroundColor: color }} className="rounded" />
        ))}
      </div>
    </div>
  );
}

export function Step5VoiceAudio({
  onProceed,
  onBack,
}: {
  onProceed: () => void;
  onBack: () => void;
}) {
  return (
    <div className="w-full max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold mb-2">5. Auto Audio Editing</h2>
      <p className="text-gray-400 mb-8">AI layers voice acting, background score, and sound effects onto the video timeline.</p>

      <div className="bg-[#111114] border border-[#27272a] rounded-xl p-6 space-y-4">
        <div className="bg-[#050505] p-4 rounded-lg border border-[#27272a]">
          <div className="flex justify-between items-center mb-2 gap-3 flex-wrap">
            <span className="text-sm font-bold text-[#818cf8] flex items-center gap-2">
              <Mic className="w-4 h-4" /> Voice Track (Aryan)
            </span>
            <span className="text-xs bg-[#818cf8]/20 text-[#818cf8] px-2 py-1 rounded">Emotional Model: Intense</span>
          </div>
          <WaveformBars variant="primary" />
        </div>

        <div className="bg-[#050505] p-4 rounded-lg border border-[#27272a]">
          <div className="flex justify-between items-center mb-2 gap-3 flex-wrap">
            <span className="text-sm font-bold text-gray-300 flex items-center gap-2">
              <Zap className="w-4 h-4" /> Sound Effects
            </span>
            <span className="text-xs bg-gray-700 text-gray-300 px-2 py-1 rounded">Auto-Matched</span>
          </div>
          <div className="h-8 w-full bg-[#27272a] rounded overflow-hidden flex items-center px-1 space-x-1 opacity-50">
            <div className="w-20" />
            <div className="flex items-end gap-1">
              {[4, 6, 4].map((h, i) => (
                <div key={i} className="w-1 rounded" style={{ height: `${h * 1.1}px`, backgroundColor: "#9ca3af" }} />
              ))}
            </div>
            <div className="w-32" />
            <div className="h-8 w-2 bg-red-400 rounded" />
          </div>
        </div>

        <div className="bg-[#050505] p-4 rounded-lg border border-[#27272a]">
          <div className="flex justify-between items-center mb-2 gap-3 flex-wrap">
            <span className="text-sm font-bold text-[#34d399] flex items-center gap-2">
              <Headphones className="w-4 h-4" /> Background Music
            </span>
            <span className="text-xs bg-[#34d399]/20 text-[#34d399] px-2 py-1 rounded">
              Generated: Cyber-Synth
            </span>
          </div>
          <div className="h-8 w-full bg-[#27272a] rounded overflow-hidden flex items-center px-1 space-x-1 opacity-70">
            <div className="flex items-end gap-1 w-full justify-center">
              {[3, 4, 3, 5, 4, 3, 6, 4, 5, 7, 5, 4, 6].map((h, i) => (
                <div key={i} style={{ height: `${h}px`, width: "4px", backgroundColor: "#34d399" }} className="rounded" />
              ))}
            </div>
          </div>
        </div>
      </div>

      <StepActions
        onBack={onBack}
        onNext={onProceed}
        nextLabel="Final Assembly"
      />
    </div>
  );
}


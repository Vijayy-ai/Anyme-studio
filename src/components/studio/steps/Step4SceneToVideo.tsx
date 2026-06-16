"use client";

import { Image as ImageIcon, Layers } from "lucide-react";
import { StepActions } from "../StepActions";

const scenes = [
  { id: "SCENE 01", label: "Aryan sprinting...", accent: "primary" as const },
  { id: "SCENE 02", label: "Haveli confrontation...", accent: null },
  { id: "SCENE 03", label: "Artifact glows red...", accent: "danger" as const },
  { id: "SCENE 04", label: "To be continued...", accent: null },
];

export function Step4SceneToVideo({
  onProceed,
  onBack,
}: {
  onProceed: () => void;
  onBack: () => void;
}) {
  return (
    <div className="w-full max-w-5xl mx-auto">
      <div className="flex justify-between items-end mb-6 flex-col md:flex-row gap-4">
        <div>
          <h2 className="text-3xl font-bold mb-2">4. Scene-to-Video Generation</h2>
          <p className="text-gray-400">Converting script text directly into animated vertical scenes.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {scenes.map((s) => (
          <div key={s.id} className="bg-[#111114] border border-[#27272a] rounded-xl p-2 relative">
            <div className="absolute top-4 left-4 bg-black/60 px-2 py-1 rounded text-[10px] font-bold z-10">
              {s.id}
            </div>
            <div className="w-full aspect-[9/16] bg-[#050505] rounded-lg border border-[#27272a] flex items-center justify-center overflow-hidden relative">
              <ImageIcon className="text-3xl text-gray-600" />
              <div
                className={[
                  "absolute inset-0 bg-gradient-to-t",
                  s.accent === "primary" ? "from-[#818cf8]/20 to-transparent" : "",
                  s.accent === "danger" ? "from-red-500/20 to-transparent" : "",
                ].join(" ")}
              />
            </div>
            <p className="text-xs text-gray-400 mt-2 truncate px-1">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="mt-auto flex items-center gap-4 bg-[#111114] p-4 rounded-xl border border-[#27272a]">
        <span className="inline-flex w-8 h-8 shrink-0 items-center justify-center rounded-full bg-[#34d399]/20 text-[#34d399]">
          <Layers className="w-4 h-4" />
        </span>
        <span className="text-sm font-medium">
          All 4 scenes generated. Lip movements synced to metadata.
        </span>
      </div>

      <StepActions
        onBack={onBack}
        onNext={onProceed}
        nextLabel="Add Voice & Music"
      />
    </div>
  );
}


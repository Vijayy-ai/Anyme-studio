"use client";

import { Info, Lock, User } from "lucide-react";
import { StepActions } from "../StepActions";

export function Step3CharacterLock({
  onGenerate,
  onBack,
}: {
  onGenerate: () => void;
  onBack: () => void;
}) {
  return (
    <div className="w-full max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold mb-2">3. Character Lock</h2>
      <p className="text-gray-400 mb-8">
        Creating a persistent reference sheet to ensure the face and outfit remain
        identical across all generated frames.
      </p>

      <div className="bg-[#111114] border border-[#27272a] rounded-xl p-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#34d399]/10 rounded-full blur-3xl" />

        <div className="flex gap-8 relative z-10 flex-col md:flex-row">
          <div className="w-48 h-64 bg-[#050505] border-2 border-[#34d399] border-dashed rounded-xl flex flex-col items-center justify-center text-[#34d399]">
            <User className="text-5xl mb-4" />
            <span className="font-bold tracking-widest uppercase text-sm">Aryan_Ref_01</span>
            <span className="text-xs mt-2 text-gray-500">Seed: 88472910</span>
          </div>

          <div className="flex-1 space-y-4">
            <div>
              <h3 className="text-2xl font-bold text-white mb-1">Aryan</h3>
              <div className="flex gap-2 flex-wrap">
                <span className="text-xs font-semibold bg-white/10 text-white px-2 py-1 rounded">
                  Protagonist
                </span>
                <span className="text-xs font-semibold bg-[#34d399]/20 text-[#34d399] px-2 py-1 rounded flex items-center gap-1">
                  <Lock className="w-3.5 h-3.5" />
                  Likeness Locked
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-[#27272a]">
              <div>
                <span className="block text-xs text-gray-500 uppercase font-bold mb-1">
                  Face Topology
                </span>
                <div className="h-2 w-full bg-[#050505] rounded-full overflow-hidden">
                  <div className="h-full bg-[#34d399] w-[100%]" />
                </div>
              </div>
              <div>
                <span className="block text-xs text-gray-500 uppercase font-bold mb-1">
                  Outfit Consistency
                </span>
                <div className="h-2 w-full bg-[#050505] rounded-full overflow-hidden">
                  <div className="h-full bg-[#34d399] w-[95%]" />
                </div>
              </div>
            </div>

            <p className="text-sm text-gray-400 mt-4 leading-relaxed flex items-start gap-2">
              <Info className="w-4 h-4 mt-0.5 text-gray-500 flex-none" />
              The AI has saved the
              exact spatial coordinates of the character&apos;s facial structure. Any prompt
              mentioning &quot;Aryan&quot; will now use this exact mapping instead of hallucinating a
              new face.
            </p>
          </div>
        </div>
      </div>

      <StepActions
        onBack={onBack}
        onNext={onGenerate}
        nextLabel="Generate Video"
        nextVariant="accent"
      />
    </div>
  );
}


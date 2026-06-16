"use client";

import { CheckCircle2 } from "lucide-react";
import { StepActions } from "../StepActions";
import type { DetectedCharacter } from "@/lib/types";

const defaultCharacters: DetectedCharacter[] = [
  { name: "Aryan", role: "Main" },
  { name: "Goon 1", role: "Extra" },
];

function previewSeed(seed: string) {
  const trimmed = seed.trim();
  if (!trimmed) return "";
  return trimmed.length > 90 ? `${trimmed.slice(0, 90)}...` : trimmed;
}

export function Step2ScriptGeneration({
  seed,
  onProceed,
  onBack,
}: {
  seed: string;
  onProceed: () => void;
  onBack: () => void;
}) {
  const seedPreview = previewSeed(seed);

  return (
    <div className="w-full max-w-4xl mx-auto flex flex-col">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h2 className="text-3xl font-bold mb-2">2. AI Script Generation</h2>
          <p className="text-gray-400">
            The LLM has structured your seed into a vertical-format micro-drama.
          </p>
        </div>
        <div className="bg-[#111114] border border-[#27272a] px-4 py-2 rounded-lg text-sm text-[#818cf8] font-mono flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" />
          Cliffhanger Logic Applied
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Script Preview */}
        <div className="bg-[#111114] border border-[#27272a] rounded-2xl p-6 overflow-y-auto font-mono text-[13px] leading-relaxed text-gray-300 lg:w-2/3 max-h-[55vh] lg:max-h-[60vh]">
          <div className="text-[#818cf8] mb-4 font-semibold tracking-wide">
            [SCENE 1: COLD OPEN - 00:00 - 00:15]
          </div>
          <pre className="mb-6">
{`EXT. JAIPUR ALLEYWAY - NIGHT
Neon lights reflect in puddles. ARYAN (19, tech-wear, glowing goggles) sprints, clutching a glowing copper artifact.
NARRATOR (V.O): ${seedPreview || "They said the old myths were dead. They lied."}`}
          </pre>

          <div className="text-[#818cf8] mb-4 font-semibold tracking-wide">
            [SCENE 2: CONFRONTATION - 00:15 - 00:45]
          </div>
          <pre className="mb-6">
{`INT. ABANDONED HAVELI - CONTINUOUS
Aryan is cornered by three SHADOW CORPORATE GOONS.
GOON 1: Hand over the relic, kid.
Aryan smirks, turning the dial on the artifact. Six neon-blue drones swarm out of the shadows.`}
          </pre>

          <div className="text-[#818cf8] font-semibold tracking-wide mb-4">
            [SCENE 3: CLIFFHANGER HOOK - 00:45 - 00:60]
          </div>
          <pre className="text-gray-200">
{`The drones prepare to fire. Suddenly, the artifact burns red hot.
Aryan screams, dropping it. It cracks open, revealing... not tech, but a glowing eye.

[CUT TO BLACK]
TEXT ON SCREEN: TO BE CONTINUED`}
          </pre>
        </div>

        {/* Characters Sidebar */}
        <div className="lg:w-1/3 flex flex-col gap-4">
          <div className="bg-[#111114] border border-[#27272a] rounded-2xl p-5">
            <h4 className="text-xs font-bold text-gray-500 uppercase mb-3 tracking-widest">
              Detected Characters
            </h4>
            <div className="space-y-2">
              {defaultCharacters.map((c, idx) => (
                <div
                  key={`${c.name}-${idx}`}
                  className="bg-[#050505] p-3.5 rounded-xl border border-[#27272a] flex items-center justify-between"
                >
                  <span className={c.role === "Main" ? "text-white font-medium" : "text-gray-400 font-medium"}>
                    {c.name}
                  </span>
                  <span
                    className={[
                      "text-[10px] px-2.5 py-0.5 rounded-full font-medium",
                      c.role === "Main"
                        ? "bg-[#818cf8]/20 text-[#818cf8]"
                        : "bg-[#27272a] text-gray-400",
                    ].join(" ")}
                  >
                    {c.role}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Desktop actions only — mobile uses sticky bar */}
      <StepActions
        onBack={onBack}
        onNext={onProceed}
        nextLabel="Proceed to Character Lock"
        nextVariant="primary"
      />
    </div>
  );
}


"use client";

import { useMemo, useState } from "react";
import { FolderOpen, Plus, Users } from "lucide-react";
import { PipelineSidebar } from "./PipelineSidebar";
import { ProcessingOverlay } from "./ProcessingOverlay";
import { DemoDisclaimer } from "./DemoDisclaimer";
import { Step1ConceptInput } from "./steps/Step1ConceptInput";
import { Step2ScriptGeneration } from "./steps/Step2ScriptGeneration";
import { Step3CharacterLock } from "./steps/Step3CharacterLock";
import { Step4SceneToVideo } from "./steps/Step4SceneToVideo";
import { Step5VoiceAudio } from "./steps/Step5VoiceAudio";
import { Step6FinalAssembly } from "./steps/Step6FinalAssembly";
import {
  DEFAULT_STORY_SEED,
  GENRES,
  PIPELINE_STEPS,
  PROCESSING_MESSAGES,
  TARGET_LENGTHS,
} from "@/lib/constants";
import type { PipelineStepConfig } from "@/lib/types";

function clampStep(n: number) {
  return Math.min(6, Math.max(1, n));
}

export function AnyMeStudio() {
  const [activeStep, setActiveStep] = useState<number>(1);
  const [processing, setProcessing] = useState(false);
  const [processingText, setProcessingText] = useState("");

  const [genre, setGenre] = useState<string>(GENRES[0]);
  const [targetLength, setTargetLength] = useState<string>(TARGET_LENGTHS[1]);
  const [seed, setSeed] = useState<string>(DEFAULT_STORY_SEED);

  const steps: PipelineStepConfig[] = useMemo(() => PIPELINE_STEPS, []);

  const goBack = () => {
    if (processing) return;
    setActiveStep((step) => clampStep(step - 1));
  };

  const processStep = (currentId: number, nextId: number, loadingText: string) => {
    if (processing) return;
    if (activeStep !== currentId) return;

    setProcessingText(loadingText);
    setProcessing(true);

    // Demo mode: we keep showing predefined scene cards,
    // but the prompt text affects the narration preview.
    window.setTimeout(() => {
      setActiveStep(clampStep(nextId));
      setProcessing(false);
    }, 1600);
  };

  return (
    <div className="h-screen w-full flex flex-col font-sans bg-[#050505] text-white overflow-hidden">
      <header className="h-16 glass-panel flex items-center justify-between px-6 z-10 shrink-0">
        <div className="flex items-center gap-4">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#818cf8] to-[#34d399] flex items-center justify-center font-bold text-white shadow-lg">
            A
          </div>
          <h1 className="text-xl font-bold tracking-tight">
            AnyMe <span className="text-[#34d399]">Studio</span>
            <span className="text-xs bg-[#27272a] px-2 py-1 rounded ml-2 text-gray-400 font-medium">
              BETA
            </span>
          </h1>
        </div>
        <div className="hidden md:flex items-center gap-6 text-sm text-gray-400 font-medium">
          <span className="hover:text-white cursor-pointer">
            <FolderOpen className="w-4 h-4 inline-block mr-2" aria-hidden="true" />
            Projects
          </span>
          <span className="hover:text-white cursor-pointer">
            <Users className="w-4 h-4 inline-block mr-2" aria-hidden="true" />
            Characters
          </span>
          <span className="text-white bg-[#27272a] px-4 py-2 rounded-full cursor-pointer">
            <Plus className="w-4 h-4 inline-block mr-2" aria-hidden="true" />
            New Series
          </span>
        </div>

        {/* Mobile: small progress */}
        <div className="md:hidden text-xs text-gray-400 font-medium">
          Step {activeStep} / 6
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        <PipelineSidebar steps={steps} activeStep={activeStep} />

        <main className="flex-1 bg-[#0a0a0c] p-6 md:p-10 overflow-y-auto relative">
          <ProcessingOverlay open={processing} text={processingText} />
          <DemoDisclaimer />

          <div key={activeStep} className="stepFadeIn">
            {activeStep === 1 && (
              <Step1ConceptInput
                genre={genre}
                setGenre={setGenre}
                targetLength={targetLength}
                setTargetLength={setTargetLength}
                seed={seed}
                setSeed={setSeed}
                onGenerate={() =>
                  processStep(1, 2, PROCESSING_MESSAGES[1] ?? "Generating...")
                }
              />
            )}

            {activeStep === 2 && (
              <Step2ScriptGeneration
                seed={seed}
                onBack={goBack}
                onProceed={() =>
                  processStep(2, 3, PROCESSING_MESSAGES[2] ?? "Extracting...")
                }
              />
            )}

            {activeStep === 3 && (
              <Step3CharacterLock
                onBack={goBack}
                onGenerate={() =>
                  processStep(3, 4, PROCESSING_MESSAGES[3] ?? "Rendering...")
                }
              />
            )}

            {activeStep === 4 && (
              <Step4SceneToVideo
                onBack={goBack}
                onProceed={() =>
                  processStep(4, 5, PROCESSING_MESSAGES[4] ?? "Synthesizing...")
                }
              />
            )}

            {activeStep === 5 && (
              <Step5VoiceAudio
                onBack={goBack}
                onProceed={() =>
                  processStep(5, 6, PROCESSING_MESSAGES[5] ?? "Finalizing...")
                }
              />
            )}

            {activeStep === 6 && <Step6FinalAssembly onBack={goBack} />}
          </div>
        </main>
      </div>
    </div>
  );
}


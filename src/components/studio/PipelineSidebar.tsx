import { CheckCircle2 } from "lucide-react";
import type { PipelineStepConfig } from "@/lib/types";

export function PipelineSidebar({
  steps,
  activeStep,
}: {
  steps: PipelineStepConfig[];
  activeStep: number;
}) {
  return (
    <aside className="hidden md:flex w-64 glass-panel border-t-0 border-l-0 p-6 flex-col justify-between shrink-0">
      <div>
        <h2 className="text-xs uppercase tracking-widest text-gray-500 font-bold mb-6">
          Production Pipeline
        </h2>

        <div className="relative space-y-8 before:absolute before:inset-0 before:ml-[11px] before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-[#27272a] before:to-transparent">
          {steps.map((s) => {
            const stepNum = s.id;
            const isCompleted = stepNum < activeStep;
            const isActive = stepNum === activeStep;

            return (
              <div key={s.id} className="relative flex items-center gap-4">
                <div
                  className={[
                    "w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold z-10 ring-4 ring-[#050505] transition-all",
                    isCompleted
                      ? "bg-[#34d399] text-[#050505]"
                      : isActive
                        ? "bg-[#818cf8] text-white pulse-anim"
                        : "bg-[#111114] text-[#d1d5db] border border-gray-600 opacity-40",
                  ].join(" ")}
                  aria-current={isActive ? "step" : undefined}
                >
                  {isCompleted ? (
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  ) : (
                    stepNum
                  )}
                </div>

                <span
                  className={[
                    "text-sm font-medium transition-colors",
                    isActive ? "text-white" : "text-gray-300 opacity-90",
                    isCompleted ? "text-white" : "",
                  ].join(" ")}
                >
                  {s.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="bg-[#111114] border border-[#27272a] rounded-xl p-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs text-gray-400 uppercase tracking-wider font-semibold">
            Engine Status
          </span>
          <span className="w-2 h-2 rounded-full bg-[#34d399] pulse-anim" />
        </div>
        <div className="text-sm text-white font-medium">
          GPU Cluster Active
        </div>
        <div className="text-xs text-gray-500 mt-1">Jaipur Region (ap-south)</div>
      </div>
    </aside>
  );
}


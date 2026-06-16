"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

type NextVariant = "primary" | "white" | "accent";

const nextStyles: Record<NextVariant, string> = {
  primary: "bg-[#818cf8] text-white active:bg-[#818cf8]/80",
  white: "bg-white text-black active:bg-gray-200",
  accent: "bg-[#34d399] text-[#111114] active:bg-[#34d399]/80",
};

export function StepActions({
  onNext,
  onBack,
  showBack = true,
  showNext = true,
  nextVariant = "white",
  nextIcon,
  nextLabel = "Next Step",
}: {
  onNext: () => void;
  onBack?: () => void;
  showBack?: boolean;
  showNext?: boolean;
  nextVariant?: NextVariant;
  nextIcon?: ReactNode;
  nextLabel?: string;
}) {
  return (
    <div className="mt-8 flex items-center gap-3 md:justify-end">
      {showBack && onBack && (
        <button
          type="button"
          onClick={onBack}
          className="flex-1 md:flex-none border border-[#27272a] bg-[#111114] text-white font-semibold py-3 px-5 rounded-2xl active:bg-[#27272a] transition-colors flex items-center justify-center gap-2 text-sm md:text-base"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back</span>
        </button>
      )}

      {showNext && (
        <button
          type="button"
          onClick={onNext}
          className={`flex-1 md:flex-none font-semibold py-3 px-6 rounded-2xl transition-colors flex items-center justify-center gap-2 text-sm md:text-base ${nextStyles[nextVariant]}`}
        >
          <span>{nextLabel}</span>
          {nextIcon ?? <ArrowRight className="w-4 h-4" />}
        </button>
      )}
    </div>
  );
}

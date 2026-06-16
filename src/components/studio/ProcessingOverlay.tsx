import { Cpu } from "lucide-react";
import { useEffect, useState } from "react";

export function ProcessingOverlay({ open, text }: { open: boolean; text: string }) {
  const [fillOn, setFillOn] = useState(false);

  useEffect(() => {
    if (!open) return;
    const raf = window.requestAnimationFrame(() => setFillOn(true));
    return () => window.cancelAnimationFrame(raf);
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="absolute inset-0 bg-[#050505]/80 backdrop-blur-sm z-50 flex flex-col items-center justify-center"
      role="status"
      aria-live="polite"
    >
      <Cpu className="text-4xl text-[#818cf8] mb-4 pulse-anim" />
      <h3 className="text-xl font-bold mb-6" aria-label="Processing text">
        {text || "Processing..."}
      </h3>
      <div className="w-64 h-2 bg-[#27272a] rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-[#818cf8] to-[#34d399]"
          style={{
            width: fillOn ? "100%" : "0%",
            transition: "width 1.5s ease-in-out",
          }}
        />
      </div>
    </div>
  );
}


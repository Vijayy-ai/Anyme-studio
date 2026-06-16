export function DemoDisclaimer() {
  return (
    <div className="mb-6 rounded-2xl border border-[#818cf8]/30 bg-[#818cf8]/10 px-5 py-3.5 text-sm text-gray-300 leading-relaxed flex items-start gap-3">
      <div className="mt-0.5 text-[#818cf8]">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <circle cx="12" cy="12" r="10" />
          <path d="M12 8v4M12 16h.01" />
        </svg>
      </div>
      <div>
        <span className="font-semibold text-[#818cf8]">Demo only:</span> This is a
        model of AnyMe AI showing how the pipeline will work. It is not the fully
        working product yet.
      </div>
    </div>
  );
}

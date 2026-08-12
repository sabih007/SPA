import logoSrc from "@/assets/logo.png";

export function Logo({ className = "", showText = true, invert = false }: { className?: string; showText?: boolean; invert?: boolean }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <img
        src={logoSrc}
        alt="Self Publication Agency"
        width={40}
        height={40}
        className={`h-10 w-10 object-contain ${invert ? "brightness-0 invert" : ""}`}
      />
      {showText && (
        <div className="leading-tight">
          <div className={`font-serif text-lg font-semibold tracking-tight ${invert ? "text-white" : "text-ink"}`}>
            Self Publication
          </div>
          <div className={`text-[10px] font-medium uppercase tracking-[0.3em] ${invert ? "text-teal-soft" : "text-teal"}`}>
            Agency
          </div>
        </div>
      )}
    </div>
  );
}

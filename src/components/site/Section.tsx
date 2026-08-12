import type { ReactNode } from "react";

export function Section({
  eyebrow,
  title,
  intro,
  children,
  align = "left",
  variant = "light",
  id,
}: {
  eyebrow?: string;
  title?: string;
  intro?: string;
  children?: ReactNode;
  align?: "left" | "center";
  variant?: "light" | "dark" | "cream";
  id?: string;
}) {
  const bg =
    variant === "dark" ? "bg-ink text-white" :
    variant === "cream" ? "bg-cream" :
    "bg-background";
  const alignCls = align === "center" ? "text-center mx-auto" : "";
  return (
    <section id={id} className={`${bg} py-20 md:py-28`}>
      <div className="container-editorial">
        {(eyebrow || title || intro) && (
          <div className={`max-w-3xl mb-14 ${alignCls}`}>
            {eyebrow && (
              <div className={`eyebrow ${variant === "dark" ? "text-teal-soft" : ""}`}>
                <span className="h-px w-6 bg-current inline-block" /> {eyebrow}
              </div>
            )}
            {title && (
              <h2 className="mt-4 font-serif text-4xl md:text-5xl leading-[1.1] font-medium">
                {title}
              </h2>
            )}
            {intro && (
              <p className={`mt-5 text-lg leading-relaxed ${variant === "dark" ? "text-white/75" : "text-muted-foreground"}`}>
                {intro}
              </p>
            )}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}

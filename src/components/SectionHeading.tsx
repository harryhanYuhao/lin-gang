import { type ReactNode } from "react";

type SectionHeadingProps = {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  className?: string;
};

/** Consistent eyebrow + title + description block used at the top of sections. */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className = "",
}: SectionHeadingProps) {
  const alignClass = align === "center" ? "text-center mx-auto items-center" : "text-left items-start";
  return (
    <div className={`flex max-w-2xl flex-col gap-3 ${alignClass} ${className}`}>
      {eyebrow ? (
        <span className="eyebrow">
          <span className="h-px w-6 bg-brand-500" aria-hidden />
          {eyebrow}
        </span>
      ) : null}
      <h2 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl text-balance">
        {title}
      </h2>
      {description ? (
        <p className="text-base leading-relaxed text-slate-600 text-balance">{description}</p>
      ) : null}
    </div>
  );
}

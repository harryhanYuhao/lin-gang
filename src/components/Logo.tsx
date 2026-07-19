import Image from "next/image";
import Link from "next/link";
import { company } from "@/content/site";

type LogoProps = {
  className?: string;
  variant?: "full" | "mark";
};

/** Brand lockup — wordmark next to the logomark image from the old site. */
export function Logo({ className = "", variant = "full" }: LogoProps) {
  return (
    <Link href="/" className={`group inline-flex items-center gap-2.5 ${className}`} aria-label={`${company.name} home`}>
      <span className="relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-lg bg-brand-700 shadow-sm transition-transform group-hover:scale-105">
        <Image
          src="/images/logo/lingang-logo.png"
          alt=""
          fill
          sizes="36px"
          className="object-contain p-1"
          priority
        />
      </span>
      {variant === "full" ? (
        <span className="flex flex-col leading-none">
          <span className="text-base font-bold tracking-tight text-slate-900">{company.name}</span>
          <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-brand-700">
            Green Tech Packaging
          </span>
        </span>
      ) : null}
    </Link>
  );
}

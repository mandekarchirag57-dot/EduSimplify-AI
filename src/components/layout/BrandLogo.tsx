import Link from "next/link";
import { Sparkles } from "lucide-react";

interface BrandLogoProps {
  href?: string;
  showTagline?: boolean;
  compact?: boolean;
}

export function BrandLogo({
  href = "/",
  showTagline = false,
  compact = false,
}: BrandLogoProps) {
  return (
    <Link href={href} className="inline-flex items-center gap-2.5 group focus:outline-none">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 text-white shadow-sm shadow-blue-500/20 transition-transform duration-200 group-hover:scale-105">
        <Sparkles className="h-5 w-5" />
      </div>
      <div className="flex flex-col">
        <span
          className={`font-bold tracking-tight text-slate-900 ${
            compact ? "text-base" : "text-lg"
          }`}
        >
          Edu<span className="text-blue-600">Simplify</span>{" "}
          <span className="text-purple-600">AI</span>
        </span>
        {showTagline && (
          <span className="text-[11px] font-medium text-slate-500 leading-tight">
            Complex Concepts. Simple Understanding.
          </span>
        )}
      </div>
    </Link>
  );
}

import { Link } from "@tanstack/react-router";
import logoAsset from "@/assets/emtethal-logo.png.asset.json";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link to="/" className={`flex items-center gap-2 shrink-0 ${className}`}>
      <img src={logoAsset.url} alt="Emtethal" className="h-8 w-auto" />
      <span className="text-lg font-semibold tracking-tight">emtethal</span>
    </Link>
  );
}

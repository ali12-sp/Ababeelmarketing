import { cn } from "@/lib/utils";

export default function GoldDivider({ className }: { className?: string }) {
  return (
    <div
      className={cn("h-px w-full", className)}
      style={{
        background: "linear-gradient(90deg, transparent, #C9A84C 30%, #C9A84C 70%, transparent)",
      }}
    />
  );
}

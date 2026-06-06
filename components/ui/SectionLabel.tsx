import { cn } from "@/lib/utils";

interface SectionLabelProps {
  children?: React.ReactNode;
  className?: string;
  light?: boolean;
}

export default function SectionLabel({ children, className, light }: SectionLabelProps) {
  if (!children) return null;
  return (
    <div className={cn("flex items-center gap-3 mb-4", className)}>
      <span className="block h-px w-8 bg-[#C9A84C]" />
      <span className="text-[#C9A84C] text-xs font-medium uppercase tracking-[0.2em]">
        {children}
      </span>
    </div>
  );
}

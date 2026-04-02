import { cn } from "@/lib/utils";

type ClipSectionProps = {
  children: React.ReactNode;
  className?: string;
  variant: "diagonal" | "curve" | "angled";
};

const clipPaths: Record<ClipSectionProps["variant"], string> = {
  diagonal: "polygon(0 0, 100% 0, 100% 85%, 0 100%)",
  curve: "ellipse(75% 90% at 50% 0%)",
  angled: "polygon(0 0, 100% 0, 100% 92%, 8% 100%)",
};

export function ClipSection({ children, className, variant }: ClipSectionProps) {
  return (
    <div className={cn(className)} style={{ clipPath: clipPaths[variant] }}>
      {children}
    </div>
  );
}

import React from "react";
import { cn } from "@/lib/utils";

export const BackgroundCanvas = ({ className }: { className?: string }) => {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "fixed inset-0 -z-20 pointer-events-none bg-bg transition-colors duration-300",
        "bg-[url('/textures/grain-light.png')] dark:bg-[url('/textures/grain-dark.png')] bg-repeat [background-size:384px_384px]",
        className
      )}
    >
      {/* Subtle static archival paper vignette (zero animation, zero JS) */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(92,75,55,0.08)_100%)] dark:bg-[radial-gradient(ellipse_at_center,rgba(232,224,207,0.025)_0%,transparent_55%,rgba(0,0,0,0.45)_100%)]" />
    </div>
  );
};

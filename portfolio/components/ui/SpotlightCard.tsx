import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform, HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

interface SpotlightCardProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  className?: string;
}

const SpotlightOverlay = ({
  mouseX,
  mouseY,
}: {
  mouseX: ReturnType<typeof useMotionValue<number>>;
  mouseY: ReturnType<typeof useMotionValue<number>>;
}) => {
  const springConfig = { damping: 20, stiffness: 150 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);
  const background = useTransform(
    [smoothX, smoothY],
    ([x, y]) =>
      `radial-gradient(600px circle at ${x}px ${y}px, var(--accent-primary), transparent 40%)`
  );

  return (
    <motion.div
      className="pointer-events-none absolute -inset-px rounded-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      style={{ background }}
    />
  );
};

const InteractiveSpotlightCard = ({
  children,
  className,
  style,
  onMouseMove,
  ...props
}: SpotlightCardProps) => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const { left, top } = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - left);
    mouseY.set(e.clientY - top);
    onMouseMove?.(e);
  }

  return (
    <motion.div
      data-neu-card=""
      onMouseMove={handleMouseMove}
      style={style}
      className={cn(
        "relative group overflow-hidden rounded-xl border border-black/5 bg-surface p-6 sm:p-8 transition-colors dark:border-white/10",
        className
      )}
      {...props}
    >
      <SpotlightOverlay mouseX={mouseX} mouseY={mouseY} />
      <div className="relative z-10 w-full h-full">
        {children}
      </div>
    </motion.div>
  );
};

export const SpotlightCard = ({ children, className, style, ...props }: SpotlightCardProps) => {
  const [isNeumorphic, setIsNeumorphic] = useState(true);

  useEffect(() => {
    setIsNeumorphic(document.documentElement.getAttribute("data-style") === "neumorphic");
  }, []);

  if (!isNeumorphic) {
    return (
      <InteractiveSpotlightCard className={className} style={style} {...props}>
        {children}
      </InteractiveSpotlightCard>
    );
  }

  return (
    <motion.div
      data-neu-card=""
      style={style}
      className={cn(
        "relative group overflow-hidden rounded-xl border border-black/5 bg-surface p-6 sm:p-8 transition-colors dark:border-white/10",
        className
      )}
      {...props}
    >
      {/* Content */}
      <div className="relative z-10 w-full h-full">
        {children}
      </div>
    </motion.div>
  );
};

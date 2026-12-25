"use client";
import React, { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";

interface Particle3D {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  radius: number;
  hueOffset: number;
}

export const BackgroundCanvas = ({ className }: { className?: string }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const [hasHover, setHasHover] = useState(false);

  // Mouse motion coordinates
  const mouseX = useMotionValue(-1000);
  const mouseY = useMotionValue(-1000);

  // Primary spring: responsive lead color glow (indigo/violet)
  const springX1 = useSpring(mouseX, { stiffness: 95, damping: 22 });
  const springY1 = useSpring(mouseY, { stiffness: 95, damping: 22 });

  // Secondary spring: trailing color glow that follows with momentum
  const springX2 = useSpring(mouseX, { stiffness: 45, damping: 18 });
  const springY2 = useSpring(mouseY, { stiffness: 45, damping: 18 });

  // Tertiary spring: focused core highlight
  const springX3 = useSpring(mouseX, { stiffness: 130, damping: 24 });
  const springY3 = useSpring(mouseY, { stiffness: 130, damping: 24 });

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const updateHover = () => setHasHover(mq.matches);
    updateHover();
    mq.addEventListener("change", updateHover);
    return () => mq.removeEventListener("change", updateHover);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const hoverQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let allowHover = hoverQuery.matches;
    let prefersReducedMotion = motionQuery.matches;
    let isDark = document.documentElement.classList.contains("dark");
    let isTabVisible = !document.hidden;

    let animationFrameId: number | null = null;
    let lastFrameTime = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const isLowPower = () => {
      const cores = typeof navigator !== "undefined" ? navigator.hardwareConcurrency || 8 : 8;
      return width < 768 || cores <= 4;
    };

    let lowPower = isLowPower();
    let frameInterval = lowPower ? 1000 / 30 : 1000 / 60;

    let rawMouseX = -1000;
    let rawMouseY = -1000;
    let smoothMouseX = width / 2;
    let smoothMouseY = height / 2;
    let mouseSpeed = 0;
    let lastMouseX = 0;
    let lastMouseY = 0;

    let targetTiltX = 0;
    let targetTiltY = 0;
    let currentTiltX = 0;
    let currentTiltY = 0;
    let scrollYOffset = 0;

    const handleMouseMove = (e: MouseEvent) => {
      if (!allowHover) return;
      rawMouseX = e.clientX;
      rawMouseY = e.clientY;
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);

      targetTiltY = (e.clientX / width - 0.5) * 0.3;
      targetTiltX = -(e.clientY / height - 0.5) * 0.3;

      const dx = e.clientX - lastMouseX;
      const dy = e.clientY - lastMouseY;
      mouseSpeed = Math.min(Math.hypot(dx, dy), 40);
      lastMouseX = e.clientX;
      lastMouseY = e.clientY;
    };

    const handleScroll = () => {
      scrollYOffset = window.scrollY * 0.08;
    };

    const particleCount = lowPower ? 24 : 42;
    const particles: Particle3D[] = [];
    const spreadX = Math.max(width * 0.7, 500);
    const spreadY = Math.max(height * 0.7, 500);
    const spreadZ = 450;

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: (Math.random() - 0.5) * spreadX * 2,
        y: (Math.random() - 0.5) * spreadY * 2,
        z: (Math.random() - 0.5) * spreadZ,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
        vz: (Math.random() - 0.5) * 0.28,
        radius: Math.random() * 1.5 + 1.2,
        hueOffset: i % 3 === 0 ? 0 : i % 3 === 1 ? 1 : 2,
      });
    }

    const rotateY = (x: number, y: number, z: number, angle: number): [number, number, number] => {
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      return [x * cos + z * sin, y, -x * sin + z * cos];
    };

    const rotateX = (x: number, y: number, z: number, angle: number): [number, number, number] => {
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      return [x, y * cos - z * sin, y * sin + z * cos];
    };

    const fov = 650;

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      const centerX = width / 2;
      const centerY = height / 2;

      if (allowHover && !prefersReducedMotion) {
        smoothMouseX += (rawMouseX - smoothMouseX) * 0.08;
        smoothMouseY += (rawMouseY - smoothMouseY) * 0.08;
        mouseSpeed *= 0.94;
        currentTiltX += (targetTiltX - currentTiltX) * 0.05;
        currentTiltY += (targetTiltY - currentTiltY) * 0.05;
      }

      // Interactive radial glow following the cursor (desktop hover devices only)
      if (allowHover && !prefersReducedMotion && rawMouseX > -500) {
        const glowRadius = Math.min(Math.max(width * 0.35, 300), 550) + mouseSpeed * 3;
        const colorGrad = ctx.createRadialGradient(
          smoothMouseX,
          smoothMouseY,
          0,
          smoothMouseX,
          smoothMouseY,
          glowRadius
        );

        if (isDark) {
          colorGrad.addColorStop(0, "rgba(99, 102, 241, 0.20)");
          colorGrad.addColorStop(0.35, "rgba(129, 140, 248, 0.10)");
          colorGrad.addColorStop(0.65, "rgba(79, 70, 229, 0.04)");
          colorGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
        } else {
          colorGrad.addColorStop(0, "rgba(79, 70, 229, 0.12)");
          colorGrad.addColorStop(0.4, "rgba(99, 102, 241, 0.06)");
          colorGrad.addColorStop(0.7, "rgba(129, 140, 248, 0.03)");
          colorGrad.addColorStop(1, "rgba(255, 255, 255, 0)");
        }

        ctx.fillStyle = colorGrad;
        ctx.fillRect(0, 0, width, height);
      }

      const projected: {
        px: number;
        py: number;
        scale: number;
        highlight: boolean;
      }[] = [];

      const nearCursorRadius = 220;
      const nearCursorRadiusSq = nearCursorRadius * nearCursorRadius;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (!prefersReducedMotion) {
          p.x += p.vx;
          p.y += p.vy;
          p.z += p.vz;

          if (p.x < -spreadX) p.x = spreadX;
          if (p.x > spreadX) p.x = -spreadX;
          if (p.y < -spreadY) p.y = spreadY;
          if (p.y > spreadY) p.y = -spreadY;
          if (p.z < -spreadZ / 2) p.z = spreadZ / 2;
          if (p.z > spreadZ / 2) p.z = -spreadZ / 2;
        }

        const [x1, y1, z1] = rotateY(p.x, p.y - scrollYOffset, p.z, currentTiltY);
        const [x2, y2, z2] = rotateX(x1, y1, z1, currentTiltX);

        const depth = z2 + 250;
        const scale = fov / (fov + depth);
        const px = centerX + x2 * scale;
        const py = centerY + y2 * scale;

        let isNearCursor = false;
        let cursorInfluence = 0;
        if (allowHover && !prefersReducedMotion && rawMouseX > -500) {
          const dmx = px - smoothMouseX;
          const dmy = py - smoothMouseY;
          const distMouseSq = dmx * dmx + dmy * dmy;
          if (distMouseSq < nearCursorRadiusSq) {
            isNearCursor = true;
            cursorInfluence = 1 - Math.sqrt(distMouseSq) / nearCursorRadius;
          }
        }

        let color: string;
        const baseAlpha = Math.max(0.12, Math.min(0.65, (scale - 0.4) * 0.7));
        const activeAlpha = Math.min(baseAlpha + cursorInfluence * 0.6, 0.95);

        if (cursorInfluence > 0.05) {
          if (p.hueOffset === 0) {
            color = isDark ? `rgba(99, 102, 241, ${activeAlpha})` : `rgba(79, 70, 229, ${activeAlpha})`;
          } else if (p.hueOffset === 1) {
            color = isDark ? `rgba(199, 210, 254, ${activeAlpha})` : `rgba(99, 102, 241, ${activeAlpha})`;
          } else {
            color = isDark ? `rgba(129, 140, 248, ${activeAlpha})` : `rgba(79, 70, 229, ${activeAlpha * 0.85})`;
          }
        } else {
          color = isDark
            ? `rgba(224, 231, 255, ${baseAlpha * 0.45})`
            : `rgba(100, 116, 139, ${baseAlpha * 0.4})`;
        }

        projected.push({
          px,
          py,
          scale,
          highlight: isNearCursor,
        });

        const dynamicRadius = p.radius * scale * (1 + cursorInfluence * 1.2);
        ctx.beginPath();
        ctx.arc(px, py, dynamicRadius, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.fill();

        if (cursorInfluence > 0.3) {
          ctx.beginPath();
          ctx.arc(px, py, dynamicRadius * 2.5, 0, Math.PI * 2);
          ctx.fillStyle = isDark
            ? `rgba(99, 102, 241, ${cursorInfluence * 0.25})`
            : `rgba(79, 70, 229, ${cursorInfluence * 0.18})`;
          ctx.fill();
        }
      }

      // Connecting lines using squared distance checks to avoid unnecessary sqrt calls
      for (let i = 0; i < projected.length; i++) {
        const p1 = projected[i];
        for (let j = i + 1; j < projected.length; j++) {
          const p2 = projected[j];
          const isHighlight = p1.highlight || p2.highlight;
          const maxDist = isHighlight ? 140 : 90;
          const dx = p1.px - p2.px;
          const dy = p1.py - p2.py;
          const distSq = dx * dx + dy * dy;

          if (distSq < maxDist * maxDist) {
            const lineFactor = 1 - Math.sqrt(distSq) / maxDist;
            const minScale = Math.min(p1.scale, p2.scale);
            const lineAlpha = isHighlight ? lineFactor * 0.35 * minScale : lineFactor * 0.12 * minScale;
            const strokeStyle = isHighlight
              ? isDark
                ? `rgba(99, 102, 241, ${lineAlpha})`
                : `rgba(79, 70, 229, ${lineAlpha * 0.8})`
              : isDark
              ? `rgba(148, 163, 184, ${lineAlpha})`
              : `rgba(148, 163, 184, ${lineAlpha * 0.6})`;

            ctx.lineWidth = isHighlight ? 0.9 : 0.5;
            ctx.strokeStyle = strokeStyle;
            ctx.beginPath();
            ctx.moveTo(p1.px, p1.py);
            ctx.lineTo(p2.px, p2.py);
            ctx.stroke();
          }
        }
      }
    };

    const stopLoop = () => {
      if (animationFrameId !== null) {
        cancelAnimationFrame(animationFrameId);
        animationFrameId = null;
      }
    };

    const renderLoop = (now: number) => {
      if (!isTabVisible || prefersReducedMotion) {
        animationFrameId = null;
        return;
      }

      if (now - lastFrameTime >= frameInterval) {
        lastFrameTime = now;
        drawFrame();
      }
      animationFrameId = requestAnimationFrame(renderLoop);
    };

    const startLoop = () => {
      if (animationFrameId !== null || !isTabVisible || prefersReducedMotion) return;
      lastFrameTime = performance.now();
      animationFrameId = requestAnimationFrame(renderLoop);
    };

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      lowPower = isLowPower();
      frameInterval = lowPower ? 1000 / 30 : 1000 / 60;
      if (prefersReducedMotion) drawFrame();
    };

    const handleVisibilityChange = () => {
      isTabVisible = !document.hidden;
      if (isTabVisible && !prefersReducedMotion) {
        startLoop();
      } else {
        stopLoop();
      }
    };

    const handleMotionChange = () => {
      prefersReducedMotion = motionQuery.matches;
      if (prefersReducedMotion) {
        stopLoop();
        drawFrame();
      } else if (isTabVisible) {
        startLoop();
      }
    };

    const handleHoverChange = () => {
      allowHover = hoverQuery.matches;
    };

    const themeObserver = new MutationObserver(() => {
      const nextDark = document.documentElement.classList.contains("dark");
      if (nextDark !== isDark) {
        isDark = nextDark;
        if (prefersReducedMotion) drawFrame();
      }
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize);
    document.addEventListener("visibilitychange", handleVisibilityChange);
    motionQuery.addEventListener("change", handleMotionChange);
    hoverQuery.addEventListener("change", handleHoverChange);

    drawFrame();
    if (!prefersReducedMotion && isTabVisible) {
      startLoop();
    }

    return () => {
      stopLoop();
      themeObserver.disconnect();
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      motionQuery.removeEventListener("change", handleMotionChange);
      hoverQuery.removeEventListener("change", handleHoverChange);
    };
  }, [mouseX, mouseY]);

  return (
    <div className={cn("fixed inset-0 -z-20 pointer-events-none overflow-hidden bg-bg transition-colors duration-500 ease-out", className)}>
      {/* Aurora Ambient Drifting Blobs (radial gradients instead of expensive CSS blur filters) */}
      <motion.div
        animate={
          shouldReduceMotion
            ? undefined
            : {
                x: [0, 80, 0],
                y: [0, 40, 0],
                scale: [1, 1.15, 1],
              }
        }
        transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
        className="absolute -top-[15%] -left-[15%] w-[65%] h-[65%] rounded-full bg-[radial-gradient(closest-side,rgba(79,70,229,0.12)_0%,rgba(79,70,229,0.04)_55%,transparent_98%)] dark:bg-[radial-gradient(closest-side,rgba(99,102,241,0.14)_0%,rgba(99,102,241,0.04)_55%,transparent_98%)]"
      />
      <motion.div
        animate={
          shouldReduceMotion
            ? undefined
            : {
                x: [0, -80, 0],
                y: [0, -40, 0],
                scale: [1, 1.1, 1],
              }
        }
        transition={{ duration: 26, repeat: Infinity, ease: "linear" }}
        className="absolute top-[15%] -right-[15%] w-[60%] h-[60%] rounded-full bg-[radial-gradient(closest-side,rgba(99,102,241,0.10)_0%,rgba(99,102,241,0.03)_55%,transparent_98%)] dark:bg-[radial-gradient(closest-side,rgba(79,70,229,0.16)_0%,rgba(79,70,229,0.05)_55%,transparent_98%)]"
      />
      <motion.div
        animate={
          shouldReduceMotion
            ? undefined
            : {
                x: [0, 40, 0],
                y: [0, 80, 0],
                scale: [1, 1.25, 1],
              }
        }
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute -bottom-[15%] left-[15%] w-[70%] h-[70%] rounded-full bg-[radial-gradient(closest-side,rgba(79,70,229,0.08)_0%,rgba(79,70,229,0.02)_55%,transparent_98%)] dark:bg-[radial-gradient(closest-side,rgba(99,102,241,0.10)_0%,rgba(99,102,241,0.03)_55%,transparent_98%)]"
      />

      {/* Interactive Cursor-Following Glows (transform-only, desktop hover devices only) */}
      {hasHover && !shouldReduceMotion && (
        <>
          <motion.div
            style={{
              x: springX2,
              y: springY2,
            }}
            className="absolute -top-[450px] -left-[450px] w-[900px] h-[900px] rounded-full bg-[radial-gradient(circle_closest-side,rgba(79,70,229,0.09)_0%,rgba(79,70,229,0.03)_55%,transparent_98%)] dark:bg-[radial-gradient(circle_closest-side,rgba(99,102,241,0.13)_0%,rgba(99,102,241,0.04)_55%,transparent_98%)] pointer-events-none"
          />
          <motion.div
            style={{
              x: springX1,
              y: springY1,
            }}
            className="absolute -top-[340px] -left-[340px] w-[680px] h-[680px] rounded-full bg-[radial-gradient(circle_closest-side,rgba(79,70,229,0.12)_0%,rgba(99,102,241,0.04)_55%,transparent_98%)] dark:bg-[radial-gradient(circle_closest-side,rgba(99,102,241,0.16)_0%,rgba(99,102,241,0.05)_55%,transparent_98%)] pointer-events-none"
          />
          <motion.div
            style={{
              x: springX3,
              y: springY3,
            }}
            className="absolute -top-[170px] -left-[170px] w-[340px] h-[340px] rounded-full bg-[radial-gradient(circle_closest-side,rgba(129,140,248,0.14)_0%,rgba(129,140,248,0.04)_55%,transparent_98%)] dark:bg-[radial-gradient(circle_closest-side,rgba(165,180,252,0.18)_0%,rgba(129,140,248,0.05)_55%,transparent_98%)] pointer-events-none"
          />
        </>
      )}

      {/* Interactive 3D Perspective Canvas Layer with reactive particles & light wake */}
      <canvas ref={canvasRef} className="absolute inset-0 z-0 pointer-events-none" />
    </div>
  );
};

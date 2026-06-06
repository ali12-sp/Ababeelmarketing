"use client";
import { useEffect } from "react";

export default function ClientEffects() {
  useEffect(() => {
    // Custom cursor
    const dot = document.getElementById("cursor-dot");
    const ring = document.getElementById("cursor-ring");
    if (!dot || !ring) return;

    let mouseX = 0, mouseY = 0;
    let ringX = 0, ringY = 0;

    const moveCursor = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.left = mouseX + "px";
      dot.style.top = mouseY + "px";
    };

    const animateRing = () => {
      ringX += (mouseX - ringX) * 0.12;
      ringY += (mouseY - ringY) * 0.12;
      ring.style.left = ringX + "px";
      ring.style.top = ringY + "px";
      requestAnimationFrame(animateRing);
    };

    window.addEventListener("mousemove", moveCursor);
    animateRing();

    // Scale on hover
    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest("a, button, [role='button']")) {
        dot.style.transform = "translate(-50%, -50%) scale(2)";
        ring.style.transform = "translate(-50%, -50%) scale(1.5)";
        ring.style.opacity = "0.8";
      } else {
        dot.style.transform = "translate(-50%, -50%) scale(1)";
        ring.style.transform = "translate(-50%, -50%) scale(1)";
        ring.style.opacity = "0.5";
      }
    };
    window.addEventListener("mouseover", onMouseOver);

    // Scroll progress
    const progress = document.getElementById("scroll-progress");
    const updateProgress = () => {
      if (!progress) return;
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      progress.style.width = pct + "%";
    };
    window.addEventListener("scroll", updateProgress, { passive: true });

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("mouseover", onMouseOver);
      window.removeEventListener("scroll", updateProgress);
    };
  }, []);

  return null;
}

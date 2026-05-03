"use client";

import { useEffect, useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
} from "framer-motion";

export function CustomCursor() {
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const springX = useSpring(cursorX, { damping: 30, stiffness: 300 });
  const springY = useSpring(cursorY, { damping: 30, stiffness: 300 });
  const [hovered, setHovered] = useState(false);
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    // Hide on touch devices
    const mq = window.matchMedia("(pointer: coarse)");
    setIsTouch(mq.matches);
    const handler = (e: MediaQueryListEvent) => setIsTouch(e.matches);
    mq.addEventListener("change", handler);

    const move = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };
    window.addEventListener("mousemove", move);

    // detect hovers
    const over = (e: MouseEvent) => {
      const el = e.target as HTMLElement;
      if (
        el.closest("a, button, select, [data-cursor='hover'], input, label, textarea")
      ) {
        setHovered(true);
      }
    };
    const out = () => setHovered(false);
    window.addEventListener("mouseover", over);
    window.addEventListener("mouseout", out);

    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
      window.removeEventListener("mouseout", out);
      mq.removeEventListener("change", handler);
    };
  }, [cursorX, cursorY]);

  if (isTouch) return null;

  return (
    <>
      {/* outer ring */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999] rounded-full border mix-blend-difference"
        style={{
          x: springX,
          y: springY,
          width: hovered ? 56 : 36,
          height: hovered ? 56 : 36,
          borderColor: "#c9a84c",
          translateX: "-50%",
          translateY: "-50%",
          transition: "width 0.3s, height 0.3s",
        }}
      />
      {/* dot */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999] rounded-full mix-blend-difference"
        style={{
          x: cursorX,
          y: cursorY,
          width: 5,
          height: 5,
          backgroundColor: "#c9a84c",
          translateX: "-50%",
          translateY: "-50%",
        }}
      />
    </>
  );
}

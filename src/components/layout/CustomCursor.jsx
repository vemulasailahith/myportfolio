import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export function CustomCursor() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const updateMousePosition = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseOver = (e) => {
      if (
        e.target.tagName.toLowerCase() === "a" ||
        e.target.tagName.toLowerCase() === "button" ||
        e.target.closest("a") ||
        e.target.closest("button")
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener("mousemove", updateMousePosition);
    window.addEventListener("mouseover", handleMouseOver);
    document.documentElement.addEventListener("mouseleave", handleMouseLeave);
    document.documentElement.addEventListener("mouseenter", handleMouseEnter);

    return () => {
      window.removeEventListener("mousemove", updateMousePosition);
      window.removeEventListener("mouseover", handleMouseOver);
      document.documentElement.removeEventListener("mouseleave", handleMouseLeave);
      document.documentElement.removeEventListener("mouseenter", handleMouseEnter);
    };
  }, [isVisible]);

  // Don't render custom cursor on touch devices
  if (typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches) {
    return null;
  }

  return (
    <>
      {/* Precise dot - follows cursor exactly */}
      <motion.div
        className="fixed top-0 left-0 w-2 h-2 rounded-full pointer-events-none z-[1000]"
        style={{
          background: "radial-gradient(circle, #00F0FF, #00bcd4)",
          boxShadow: "0 0 8px 2px rgba(0,240,255,0.6)",
        }}
        animate={{
          x: mousePosition.x - 4,
          y: mousePosition.y - 4,
          opacity: isVisible ? 1 : 0,
          scale: isHovering ? 2 : 1,
        }}
        transition={{ type: "tween", ease: "linear", duration: 0 }}
      />

      {/* Outer ring - lags behind for a smooth trail effect */}
      <motion.div
        className="fixed top-0 left-0 w-9 h-9 rounded-full pointer-events-none z-[999]"
        style={{
          border: isHovering
            ? "1.5px solid rgba(0,255,157,0.7)"
            : "1.5px solid rgba(0,240,255,0.4)",
          boxShadow: isHovering
            ? "0 0 12px rgba(0,255,157,0.3), inset 0 0 6px rgba(0,255,157,0.1)"
            : "0 0 8px rgba(0,240,255,0.2)",
        }}
        animate={{
          x: mousePosition.x - 18,
          y: mousePosition.y - 18,
          opacity: isVisible ? 1 : 0,
          scale: isHovering ? 1.4 : 1,
        }}
        transition={{ type: "spring", stiffness: 200, damping: 22, mass: 0.6 }}
      />

      {/* Ambient glow orb following cursor */}
      <motion.div
        className="fixed top-0 left-0 w-[300px] h-[300px] rounded-full pointer-events-none z-[-1]"
        style={{
          background:
            "radial-gradient(circle, rgba(0,240,255,0.06) 0%, transparent 70%)",
        }}
        animate={{
          x: mousePosition.x - 150,
          y: mousePosition.y - 150,
          opacity: isVisible ? 1 : 0,
        }}
        transition={{ type: "tween", ease: "backOut", duration: 0.6 }}
      />
    </>
  );
}

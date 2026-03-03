import { useState, useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const ringX = useSpring(cursorX, { damping: 20, stiffness: 200 });
  const ringY = useSpring(cursorY, { damping: 20, stiffness: 200 });
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    const moveCursor = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    const enterHover = () => setHovering(true);
    const leaveHover = () => setHovering(false);

    window.addEventListener("mousemove", moveCursor);

    const interactables = document.querySelectorAll("a, button, [data-cursor]");
    interactables.forEach((el) => {
      el.addEventListener("mouseenter", enterHover);
      el.addEventListener("mouseleave", leaveHover);
    });

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      interactables.forEach((el) => {
        el.removeEventListener("mouseenter", enterHover);
        el.removeEventListener("mouseleave", leaveHover);
      });
    };
  }, []);

  return (
    <div className="cursor">
      {/* Dot Wrapper */}
      <motion.div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          x: cursorX,
          y: cursorY,
          pointerEvents: "none",
        }}
      >
        <motion.div
          className="cursor-dot"
          style={{ x: "-50%", y: "-50%" }}
          animate={{ scale: hovering ? 0 : 1 }}
        />
      </motion.div>

      {/* Ring Wrapper */}
      <motion.div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          x: ringX,
          y: ringY,
          pointerEvents: "none",
        }}
      >
        <motion.div
          className="cursor-ring"
          style={{ x: "-50%", y: "-50%" }}
          animate={{
            width: hovering ? 52 : 36,
            height: hovering ? 52 : 36,
            borderColor: hovering
              ? "rgba(79, 142, 247, 0.9)"
              : "rgba(255,255,255,0.6)",
          }}
          transition={{ duration: 0.25 }}
        />
      </motion.div>
    </div>
  );
}

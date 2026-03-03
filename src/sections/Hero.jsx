import { useRef } from "react";
import { View } from "@react-three/drei";
import { motion } from "framer-motion";
import HeroSceneContent from "../components/canvas/HeroScene";
import { portfolioData } from "../data/portfolio";

export default function Hero() {
  const viewRef = useRef(null);

  return (
    <section
      id="hero"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        position: "relative",
        overflow: "hidden",
        padding: "0",
      }}
    >
      {/* View viewport for this section's 3D scene */}
      <div
        ref={viewRef}
        style={{
          position: "absolute",
          right: 0,
          top: 0,
          width: "55%",
          height: "100%",
          pointerEvents: "none",
        }}
      />
      <View
        track={viewRef}
        style={{
          position: "absolute",
          right: 0,
          top: 0,
          width: "55%",
          height: "100%",
        }}
      >
        <HeroSceneContent />
      </View>

      {/* Text content */}
      <div
        style={{
          position: "relative",
          zIndex: 10,
          maxWidth: 620,
          pointerEvents: "all",
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <p className="section-tag" style={{ marginBottom: 16 }}>
            <span className="glow-dot" style={{ marginRight: 8 }} />
            Front-End Developer
          </p>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.35 }}
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(2.8rem, 7vw, 5.5rem)",
            fontWeight: 800,
            lineHeight: 1.05,
            marginBottom: 24,
          }}
        >
          Hi, I'm <span className="gradient-text">{portfolioData.name}</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="section-body"
          style={{ marginBottom: 40 }}
        >
          {portfolioData.bio2}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.65 }}
          style={{ display: "flex", gap: 16, flexWrap: "wrap" }}
        >
          <a
            href="#projects"
            className="btn btn-primary"
            onClick={(e) => {
              e.preventDefault();
              document
                .getElementById("projects")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            View Projects ↓
          </a>
          <a
            href="#contact"
            className="btn btn-ghost"
            onClick={(e) => {
              e.preventDefault();
              document
                .getElementById("contact")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            Get In Touch
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          style={{ marginTop: 48, display: "flex", flexWrap: "wrap", gap: 8 }}
        >
          {portfolioData.skills.frontend.slice(0, 6).map((skill, i) => (
            <motion.span
              key={skill}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1 + i * 0.07 }}
              style={{
                padding: "5px 14px",
                borderRadius: 20,
                fontSize: "0.78rem",
                fontWeight: 500,
                background: "rgba(79,142,247,0.1)",
                border: "1px solid rgba(79,142,247,0.25)",
                color: "#4f8ef7",
              }}
            >
              {skill}
            </motion.span>
          ))}
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        style={{
          position: "absolute",
          bottom: 32,
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 8,
          color: "var(--muted)",
          fontSize: "0.75rem",
          letterSpacing: "0.1em",
        }}
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          style={{ fontSize: "1.2rem" }}
        >
          ↓
        </motion.div>
        <span>SCROLL</span>
      </motion.div>
    </section>
  );
}

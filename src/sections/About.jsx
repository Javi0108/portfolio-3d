import { useRef } from "react";
import { View } from "@react-three/drei";
import { motion } from "framer-motion";
import AboutSceneContent from "../components/canvas/AboutScene";
import { portfolioData } from "../data/portfolio";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.7, delay },
});

export default function About() {
  const viewRef = useRef(null);

  return (
    <section
      id="about"
      style={{
        minHeight: "100vh",
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: 40,
        alignItems: "center",
        padding: "100px max(40px, 6vw)",
      }}
    >
      {/* Text content */}
      <div>
        <motion.p className="section-tag" {...fadeUp(0)}>
          About Me
        </motion.p>
        <motion.h2 className="section-title" {...fadeUp(0.1)}>
          Building the web
          <br />
          of <span className="gradient-text">tomorrow</span>
        </motion.h2>
        <motion.p
          className="section-body"
          {...fadeUp(0.2)}
          style={{ marginBottom: 24 }}
        >
          {portfolioData.bio}
        </motion.p>
        <motion.p
          className="section-body"
          {...fadeUp(0.3)}
          style={{ marginBottom: 40 }}
        >
          {portfolioData.bio2}
        </motion.p>

        <motion.div
          {...fadeUp(0.4)}
          style={{ display: "flex", flexDirection: "column", gap: 12 }}
        >
          {portfolioData.studies.map((s, i) => (
            <div
              key={i}
              className="glass"
              style={{
                padding: "16px 20px",
                display: "flex",
                gap: 14,
                alignItems: "flex-start",
              }}
            >
              <div
                style={{
                  width: 10,
                  height: 10,
                  background: "var(--cyan)",
                  borderRadius: "50%",
                  boxShadow: "0 0 10px var(--cyan)",
                  marginTop: 5,
                  flexShrink: 0,
                }}
              />
              <div>
                <p
                  style={{
                    fontWeight: 600,
                    fontSize: "0.9rem",
                    marginBottom: 4,
                  }}
                >
                  {s.degree}
                </p>
                <p style={{ fontSize: "0.8rem", color: "var(--muted)" }}>
                  {s.description}
                </p>
              </div>
            </div>
          ))}
        </motion.div>

        <motion.div {...fadeUp(0.5)} style={{ marginTop: 32 }}>
          <p
            style={{
              fontSize: "0.75rem",
              fontWeight: 600,
              letterSpacing: "0.15em",
              color: "var(--muted)",
              textTransform: "uppercase",
              marginBottom: 14,
            }}
          >
            Skills
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {[
              ...portfolioData.skills.frontend,
              ...portfolioData.skills.backend,
            ].map((sk) => (
              <motion.span
                key={sk}
                whileHover={{ scale: 1.08, y: -2 }}
                style={{
                  padding: "6px 14px",
                  borderRadius: 20,
                  fontSize: "0.8rem",
                  fontWeight: 500,
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  color: "var(--white)",
                  cursor: "default",
                  transition: "all 0.2s ease",
                }}
              >
                {sk}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>

      {/* 3D View */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        style={{ position: "relative" }}
      >
        <div
          ref={viewRef}
          style={{ height: 500, borderRadius: 24, overflow: "hidden" }}
        />
        <View
          track={viewRef}
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: 500,
            borderRadius: 24,
          }}
        >
          <AboutSceneContent />
        </View>
        <p
          style={{
            textAlign: "center",
            fontSize: "0.75rem",
            color: "var(--muted)",
            marginTop: 12,
            letterSpacing: "0.1em",
          }}
        >
          Hover over a sphere to see the skill
        </p>
      </motion.div>

      <style>{`
        @media (max-width: 900px) {
          #about { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}

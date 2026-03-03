import { useRef } from "react";
import { View } from "@react-three/drei";
import { motion } from "framer-motion";
import ContactSceneContent from "../components/canvas/ContactScene";
import { portfolioData } from "../data/portfolio";

const socialLinks = [
  { label: "GitHub", url: portfolioData.github, icon: "⌥", color: "#f0f6ff" },
  {
    label: "LinkedIn",
    url: portfolioData.linkedin,
    icon: "💼",
    color: "#0a66c2",
  },
  { label: "Resume", url: portfolioData.cv, icon: "📄", color: "#4f8ef7" },
];

export default function Contact() {
  const viewRef = useRef(null);

  return (
    <section
      id="contact"
      style={{
        minHeight: "100vh",
        padding: "100px max(40px, 6vw)",
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: 60,
        alignItems: "center",
      }}
    >
      {/* Text */}
      <div>
        <motion.p
          className="section-tag"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          Get In Touch
        </motion.p>
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          Let's build something <span className="gradient-text">amazing</span>{" "}
          together
        </motion.h2>
        <motion.p
          className="section-body"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          style={{ marginBottom: 40 }}
        >
          I'm always open to new opportunities, interesting projects, and
          creative collaborations. Whether you have a question or just want to
          say hi — feel free to reach out!
        </motion.p>

        <motion.a
          href={`mailto:${portfolioData.email}`}
          className="btn btn-primary"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          style={{ marginBottom: 40, display: "inline-flex" }}
        >
          ✉ Say Hello
        </motion.a>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.45 }}
          style={{ display: "flex", gap: 12, flexWrap: "wrap" }}
        >
          {socialLinks.map((link, i) => (
            <motion.a
              key={link.label}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="glass"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 + i * 0.1 }}
              whileHover={{ y: -4 }}
              style={{
                padding: "12px 20px",
                borderRadius: 14,
                display: "flex",
                alignItems: "center",
                gap: 8,
                textDecoration: "none",
                color: "var(--muted)",
                fontSize: "0.875rem",
                fontWeight: 500,
                transition: "all 0.25s ease",
              }}
            >
              <span style={{ fontSize: "1.1rem" }}>{link.icon}</span>
              {link.label}
            </motion.a>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
          style={{
            marginTop: 40,
            display: "flex",
            alignItems: "center",
            gap: 10,
            fontSize: "0.82rem",
            color: "var(--muted)",
          }}
        >
          <span className="glow-dot" />
          Currently available for freelance and full-time roles
        </motion.div>
      </div>

      {/* 3D View */}
      <motion.div
        initial={{ opacity: 0, x: 40 }}
        whileInView={{ opacity: 1, x: 0 }}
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
          <ContactSceneContent />
        </View>
      </motion.div>

      {/* Footer */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        style={{
          gridColumn: "1 / -1",
          textAlign: "center",
          paddingTop: 40,
          borderTop: "1px solid var(--border)",
          fontSize: "0.82rem",
          color: "var(--muted)",
        }}
      >
        <p>
          Designed & built by{" "}
          <span style={{ color: "var(--blue)", fontWeight: 600 }}>
            Javier García Domínguez
          </span>{" "}
          · 2025 · Made with React & Three.js
        </p>
      </motion.div>

      <style>{`
        @media (max-width: 900px) {
          #contact { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}

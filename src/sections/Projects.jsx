import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { portfolioData } from "../data/portfolio";

function ProjectCard({ project, index }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      style={{ perspective: 1000 }}
    >
      <motion.div
        onClick={() => setFlipped(!flipped)}
        style={{
          position: "relative",
          height: 280,
          cursor: "none",
          transformStyle: "preserve-3d",
          transition: "transform 0.7s cubic-bezier(0.4, 0, 0.2, 1)",
          transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
        }}
        whileHover={{ y: -8, scale: 1.02 }}
        data-cursor="pointer"
      >
        {/* Front */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backfaceVisibility: "hidden",
            borderRadius: 20,
            overflow: "hidden",
            background: `linear-gradient(135deg, rgba(5,5,16,0.9), rgba(10,10,40,0.9))`,
            border: `1px solid ${project.color}30`,
            padding: 28,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          {/* Glow top */}
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: 3,
              background: `linear-gradient(90deg, transparent, ${project.color}, transparent)`,
            }}
          />

          <div>
            <div style={{ fontSize: "2.5rem", marginBottom: 12 }}>
              {project.icon}
            </div>
            <h3
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "1.15rem",
                fontWeight: 700,
                color: "var(--white)",
                marginBottom: 6,
              }}
            >
              {project.title}
            </h3>
            <p
              style={{
                fontSize: "0.82rem",
                color: "var(--muted)",
                lineHeight: 1.5,
              }}
            >
              {project.description}
            </p>
          </div>

          <div>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
              {project.tech.map((t) => (
                <span
                  key={t}
                  style={{
                    padding: "3px 10px",
                    borderRadius: 20,
                    fontSize: "0.72rem",
                    fontWeight: 500,
                    background: `${project.color}15`,
                    border: `1px solid ${project.color}35`,
                    color: project.color,
                  }}
                >
                  {t}
                </span>
              ))}
            </div>

            <div
              style={{
                display: "flex",
                gap: "10px",
                marginTop: "16px",
                zIndex: 10,
              }}
            >
              {project.url && (
                <motion.a
                  href={project.url}
                  target="_blank"
                  rel="noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  data-cursor="pointer"
                  whileHover={{ scale: 1.05 }}
                  style={{
                    padding: "6px 14px",
                    borderRadius: "20px",
                    fontSize: "0.75rem",
                    fontWeight: 600,
                    background: project.color,
                    color: "#050510",
                    textDecoration: "none",
                    cursor: "none",
                  }}
                >
                  Website
                </motion.a>
              )}
              {project.github && (
                <motion.a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  data-cursor="pointer"
                  whileHover={{ scale: 1.05 }}
                  style={{
                    padding: "6px 14px",
                    borderRadius: "20px",
                    fontSize: "0.75rem",
                    fontWeight: 600,
                    background: "transparent",
                    border: `1px solid ${project.color}`,
                    color: project.color,
                    textDecoration: "none",
                    cursor: "none",
                  }}
                >
                  GitHub
                </motion.a>
              )}
            </div>
          </div>

          <p
            style={{
              position: "absolute",
              top: 18,
              right: 18,
              fontSize: "0.7rem",
              color: "var(--muted)",
              opacity: 0.6,
            }}
          >
            Click to flip 🔄
          </p>
        </div>

        {/* Back */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
            borderRadius: 20,
            background: `linear-gradient(135deg, ${project.color}15, rgba(5,5,16,0.95))`,
            border: `1px solid ${project.color}50`,
            padding: 28,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            textAlign: "center",
            gap: 16,
          }}
        >
          <div
            style={{
              width: 60,
              height: 60,
              borderRadius: "50%",
              background: `${project.color}20`,
              border: `2px solid ${project.color}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "1.8rem",
            }}
          >
            {project.icon}
          </div>
          <h3
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "1.1rem",
              fontWeight: 700,
              color: project.color,
            }}
          >
            {project.title}
          </h3>
          <p
            style={{
              fontSize: "0.85rem",
              color: "var(--muted)",
              lineHeight: 1.65,
              maxWidth: 220,
            }}
          >
            {project.description}
          </p>
          <p
            style={{ fontSize: "0.7rem", color: "var(--muted)", opacity: 0.6 }}
          >
            Click to flip back
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Projects() {
  return (
    <section
      id="projects"
      style={{
        minHeight: "100vh",
        padding: "100px max(40px, 6vw)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        style={{ textAlign: "center", marginBottom: 60 }}
      >
        <p className="section-tag">Featured Work</p>
        <h2 className="section-title">
          Things I've <span className="gradient-text">built</span>
        </h2>
        <p
          className="section-body"
          style={{ textAlign: "center", margin: "0 auto" }}
        >
          Click any card to flip it and see more details.
        </p>
      </motion.div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
          gap: 20,
          width: "100%",
          maxWidth: 1000,
        }}
      >
        {portfolioData.projects.map((project, i) => (
          <ProjectCard key={project.title} project={project} index={i} />
        ))}
      </div>
    </section>
  );
}

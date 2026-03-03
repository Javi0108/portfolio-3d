import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { portfolioData } from "../data/portfolio";

export default function Experience() {
  const ref = useRef(null);

  return (
    <section
      id="experience"
      ref={ref}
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
        transition={{ duration: 0.7 }}
        style={{ textAlign: "center", marginBottom: 70 }}
      >
        <p className="section-tag">Work Experience</p>
        <h2 className="section-title">
          Where I've <span className="gradient-text">worked</span>
        </h2>
      </motion.div>

      {/* Timeline */}
      <div
        style={{
          position: "relative",
          maxWidth: 800,
          width: "100%",
          display: "flex",
          flexDirection: "column",
          gap: 0,
        }}
      >
        {/* Vertical line */}
        <div
          style={{
            position: "absolute",
            left: 28,
            top: 0,
            bottom: 0,
            width: 2,
            background:
              "linear-gradient(180deg, #4f8ef7, #9b59b6, #00d4ff, transparent)",
            borderRadius: 2,
          }}
        />

        {portfolioData.experience.map((exp, i) => (
          <motion.div
            key={exp.company}
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.15 }}
            style={{
              display: "flex",
              gap: 28,
              alignItems: "flex-start",
              paddingBottom: 48,
              paddingLeft: 0,
            }}
          >
            {/* Node */}
            <div style={{ flexShrink: 0, paddingTop: 6 }}>
              <motion.div
                whileHover={{ scale: 1.4 }}
                style={{
                  width: 16,
                  height: 16,
                  borderRadius: "50%",
                  background: exp.color,
                  boxShadow: `0 0 16px ${exp.color}`,
                  zIndex: 1,
                  position: "relative",
                  marginLeft: 20,
                  cursor: "default",
                }}
              />
            </div>

            {/* Card */}
            <motion.div
              whileHover={{ x: 6 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="glass"
              style={{
                flex: 1,
                padding: "24px 28px",
                borderLeft: `3px solid ${exp.color}`,
                borderRadius: "0 16px 16px 0",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  flexWrap: "wrap",
                  gap: 8,
                  marginBottom: 8,
                }}
              >
                <div>
                  <h3
                    style={{
                      fontSize: "1.15rem",
                      fontWeight: 700,
                      fontFamily: "var(--font-display)",
                      marginBottom: 4,
                    }}
                  >
                    <a
                      href={exp.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        color: exp.color,
                        textDecoration: "none",
                        transition: "opacity 0.2s",
                      }}
                      onMouseEnter={(e) => (e.target.style.opacity = 0.8)}
                      onMouseLeave={(e) => (e.target.style.opacity = 1)}
                    >
                      {exp.company} ↗
                    </a>
                  </h3>
                  <p style={{ fontSize: "0.8rem", color: "var(--muted)" }}>
                    {exp.location}
                  </p>
                </div>
                <span
                  style={{
                    fontSize: "0.78rem",
                    fontWeight: 600,
                    padding: "4px 12px",
                    borderRadius: 20,
                    background: `${exp.color}18`,
                    border: `1px solid ${exp.color}40`,
                    color: exp.color,
                    whiteSpace: "nowrap",
                  }}
                >
                  {exp.period}
                </span>
              </div>

              <ul
                style={{
                  paddingLeft: 0,
                  listStyle: "none",
                  display: "flex",
                  flexDirection: "column",
                  gap: 8,
                  marginTop: 12,
                }}
              >
                {exp.highlights.map((h, j) => (
                  <li
                    key={j}
                    style={{
                      display: "flex",
                      gap: 10,
                      fontSize: "0.875rem",
                      color: "var(--muted)",
                      lineHeight: 1.6,
                    }}
                  >
                    <span
                      style={{ color: exp.color, marginTop: 4, flexShrink: 0 }}
                    >
                      ▸
                    </span>
                    {h}
                  </li>
                ))}
              </ul>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

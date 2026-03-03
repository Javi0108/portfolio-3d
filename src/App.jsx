import { Suspense, useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { View } from "@react-three/drei";
import { motion, AnimatePresence } from "framer-motion";
import BackgroundScene from "./components/canvas/Background";
import Navbar from "./components/ui/Navbar";
import CustomCursor from "./components/ui/CustomCursor";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Experience from "./sections/Experience";
import Projects from "./sections/Projects";
import Contact from "./sections/Contact";
import { portfolioData } from "./data/portfolio";

// Loading screen
function LoadingScreen({ onDone }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(timer);
          setTimeout(onDone, 400);
          return 100;
        }
        return Math.min(p + Math.random() * 18 + 5, 100);
      });
    }, 100);
    return () => clearInterval(timer);
  }, [onDone]);

  return (
    <motion.div
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.6, ease: "easeInOut" }}
      style={{
        position: "fixed",
        inset: 0,
        background: "#050510",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 9999,
        gap: 32,
      }}
    >
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
        style={{
          width: 72,
          height: 72,
          borderRadius: "50%",
          background:
            "linear-gradient(#050510, #050510) padding-box, linear-gradient(135deg, #4f8ef7, #9b59b6, #00d4ff) border-box",
          border: "2px solid transparent",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <span
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 800,
            fontSize: "1.3rem",
            background: "linear-gradient(135deg, #4f8ef7, #00d4ff)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          JG
        </span>
      </motion.div>

      <div style={{ textAlign: "center" }}>
        <p
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 700,
            fontSize: "1.2rem",
            marginBottom: 6,
          }}
        >
          Javier García
        </p>
        <p
          style={{
            fontSize: "0.8rem",
            color: "var(--muted)",
            letterSpacing: "0.15em",
          }}
        >
          LOADING EXPERIENCE
        </p>
      </div>

      <div
        style={{
          width: 220,
          height: 2,
          background: "rgba(255,255,255,0.08)",
          borderRadius: 2,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            height: "100%",
            background: "linear-gradient(90deg, #4f8ef7, #00d4ff)",
            borderRadius: 2,
            width: `${Math.min(progress, 100)}%`,
            transition: "width 0.1s ease",
          }}
        />
      </div>
      <p style={{ fontSize: "0.75rem", color: "var(--muted)" }}>
        {Math.min(Math.round(progress), 100)}%
      </p>
    </motion.div>
  );
}

export default function App() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      <AnimatePresence>
        {loading && (
          <LoadingScreen onDone={() => setLoading(false)} key="loading" />
        )}
      </AnimatePresence>

      {!loading && (
        <>
          <div className="noise" />
          <CustomCursor />

          {/* Single shared Canvas — covers entire screen, handles all 3D via View.Port */}
          <Canvas
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              zIndex: 0,
              pointerEvents: "none",
            }}
            camera={{ position: [0, 0, 6], fov: 65 }}
            gl={{ antialias: true, powerPreference: "high-performance" }}
            dpr={[1, 1.5]}
            eventSource={document.getElementById("root")}
            eventPrefix="client"
          >
            <Suspense fallback={null}>
              {/* Always-on starfield background */}
              <BackgroundScene />
              {/* All section Views render here */}
              <View.Port />
            </Suspense>
          </Canvas>

          <Navbar cvUrl={portfolioData.cv} />

          <div className="sections-wrapper">
            <Hero />
            <About />
            <Experience />
            <Projects />
            <Contact />
          </div>
        </>
      )}
    </>
  );
}

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar({ cvUrl }) {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("hero");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (href) => {
    const id = href.replace("#", "");
    setActive(id);
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 200,
        padding: scrolled ? "12px 40px" : "20px 40px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        background: scrolled ? "rgba(5, 5, 16, 0.85)" : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,0.06)" : "none",
        transition: "all 0.3s ease",
      }}
    >
      {/* Logo */}
      <motion.button
        onClick={() => handleNav("#hero")}
        style={{
          background: "none",
          border: "none",
          cursor: "none",
          display: "flex",
          alignItems: "center",
          gap: "10px",
        }}
        whileHover={{ scale: 1.05 }}
      >
        <div
          style={{
            width: 36,
            height: 36,
            borderRadius: "10px",
            overflow: "hidden",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "linear-gradient(135deg, #4f8ef7, #9b59b6)",
          }}
        >
          <img
            src="/avatar.JPEG"
            alt="Javier García"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
          />
        </div>
        <span
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 700,
            fontSize: "1rem",
            color: "var(--white)",
          }}
        >
          Javier García
        </span>
      </motion.button>

      {/* Desktop Links */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "4px",
        }}
        className="nav-desktop"
      >
        {links.map((link) => (
          <button
            key={link.href}
            onClick={() => handleNav(link.href)}
            style={{
              background:
                active === link.href.replace("#", "")
                  ? "rgba(79,142,247,0.1)"
                  : "transparent",
              border: "none",
              cursor: "none",
              padding: "8px 16px",
              borderRadius: "20px",
              fontSize: "0.875rem",
              fontWeight: 500,
              fontFamily: "var(--font)",
              color:
                active === link.href.replace("#", "")
                  ? "var(--blue)"
                  : "var(--muted)",
              transition: "all 0.2s ease",
            }}
            onMouseEnter={(e) => {
              if (active !== link.href.replace("#", "")) {
                e.target.style.color = "var(--white)";
              }
            }}
            onMouseLeave={(e) => {
              if (active !== link.href.replace("#", "")) {
                e.target.style.color = "var(--muted)";
              }
            }}
          >
            {link.label}
          </button>
        ))}

        <motion.a
          href={cvUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary"
          style={{ marginLeft: 12, fontSize: "0.8rem", padding: "8px 20px" }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
        >
          Resume ↗
        </motion.a>
      </div>

      {/* Mobile burger */}
      <button
        className="mobile-menu-btn"
        onClick={() => setMenuOpen(!menuOpen)}
        style={{
          display: "none",
          background: "none",
          border: "1px solid var(--border)",
          borderRadius: 8,
          padding: "6px 10px",
          cursor: "none",
          color: "var(--white)",
          fontSize: "1.2rem",
        }}
      >
        {menuOpen ? "✕" : "☰"}
      </button>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            style={{
              position: "absolute",
              top: "100%",
              left: 0,
              right: 0,
              background: "rgba(5,5,16,0.95)",
              backdropFilter: "blur(20px)",
              borderBottom: "1px solid var(--border)",
              padding: "20px",
              display: "flex",
              flexDirection: "column",
              gap: 8,
            }}
          >
            {links.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNav(link.href)}
                style={{
                  background: "none",
                  border: "none",
                  cursor: "none",
                  padding: "12px 16px",
                  borderRadius: 10,
                  textAlign: "left",
                  color: "var(--white)",
                  fontSize: "1rem",
                  fontFamily: "var(--font)",
                }}
              >
                {link.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 768px) {
          .nav-desktop { display: none !important; }
          .mobile-menu-btn { display: block !important; }
        }
      `}</style>
    </motion.nav>
  );
}

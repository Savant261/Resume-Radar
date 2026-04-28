import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Radar, Menu, X } from "lucide-react";
import { Link } from "react-router-dom";

const navLinks = [
  { label: "Features", href: "#features" },
  { label: "Why Us", href: "#why-choose" },
  { label: "Pricing", href: "#pricing" },
  { label: "Testimonials", href: "#testimonials" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        padding: "0 40px",
        height: "72px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        backgroundColor: scrolled ? "rgba(255,255,255,0.95)" : "rgba(255,255,255,0.8)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        borderBottom: scrolled ? "1px solid var(--border)" : "1px solid transparent",
        transition: "all 0.3s ease",
        boxShadow: scrolled ? "var(--shadow-sm)" : "none",
      }}
    >
      {/* Logo */}
      <Link to="/" style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <div
          style={{
            width: "36px",
            height: "36px",
            borderRadius: "50%",
            background: "linear-gradient(135deg, var(--primary), var(--primary-lt))",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Radar style={{ width: "20px", height: "20px", color: "white" }} />
        </div>
        <span
          style={{
            fontFamily: "var(--font-heading)",
            fontWeight: 700,
            fontSize: "1.3rem",
            color: "var(--text-heading)",
          }}
        >
          ResumeRadar
        </span>
      </Link>

      {/* Desktop Links */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "32px",
        }}
        className="nav-desktop-links"
      >
        {navLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            style={{
              fontSize: "0.95rem",
              fontWeight: 500,
              color: "var(--text-body)",
              transition: "color 0.2s ease",
              fontFamily: "var(--font-body)",
            }}
            onMouseEnter={(e) => (e.target.style.color = "var(--text-heading)")}
            onMouseLeave={(e) => (e.target.style.color = "var(--text-body)")}
          >
            {link.label}
          </a>
        ))}
      </div>

      {/* Desktop CTA */}
      <div style={{ display: "flex", alignItems: "center", gap: "12px" }} className="nav-desktop-cta">
        <Link
          to="/login"
          style={{
            fontSize: "0.95rem",
            fontWeight: 500,
            color: "var(--text-body)",
            padding: "8px 20px",
            transition: "color 0.2s",
          }}
          onMouseEnter={(e) => (e.target.style.color = "var(--text-heading)")}
          onMouseLeave={(e) => (e.target.style.color = "var(--text-body)")}
        >
          Sign In
        </Link>
        <Link
          to="/signup"
          style={{
            fontSize: "0.95rem",
            fontWeight: 600,
            color: "white",
            backgroundColor: "var(--orange)",
            padding: "10px 24px",
            borderRadius: "var(--radius-full)",
            transition: "background-color 0.2s",
          }}
          onMouseEnter={(e) => (e.target.style.backgroundColor = "var(--orange-hover)")}
          onMouseLeave={(e) => (e.target.style.backgroundColor = "var(--orange)")}
        >
          Get Started
        </Link>
      </div>

      {/* Mobile Hamburger */}
      <button
        className="nav-mobile-toggle"
        onClick={() => setMobileOpen(!mobileOpen)}
        style={{
          display: "none",
          background: "none",
          border: "none",
          padding: "8px",
          color: "var(--text-heading)",
        }}
      >
        {mobileOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="nav-mobile-menu"
            style={{
              position: "absolute",
              top: "72px",
              left: 0,
              right: 0,
              backgroundColor: "white",
              padding: "24px",
              display: "flex",
              flexDirection: "column",
              gap: "16px",
              borderBottom: "1px solid var(--border)",
              boxShadow: "var(--shadow-md)",
            }}
          >
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                style={{
                  fontSize: "1rem",
                  fontWeight: 500,
                  color: "var(--text-body)",
                  padding: "8px 0",
                }}
              >
                {link.label}
              </a>
            ))}
            <Link
              to="/signup"
              style={{
                fontSize: "0.95rem",
                fontWeight: 600,
                color: "white",
                backgroundColor: "var(--orange)",
                padding: "12px 24px",
                borderRadius: "var(--radius-full)",
                textAlign: "center",
                marginTop: "8px",
              }}
            >
              Get Started
            </Link>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 768px) {
          .nav-desktop-links { display: none !important; }
          .nav-desktop-cta { display: none !important; }
          .nav-mobile-toggle { display: block !important; }
        }
      `}</style>
    </motion.nav>
  );
};

export default Navbar;

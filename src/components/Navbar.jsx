import React, { useEffect, useId, useState } from "react";
import { NavLink } from "react-router-dom";
import { AnimatePresence, m, useReducedMotion } from "motion/react";
import { MenuIcon, XIcon } from "lucide-react";
import { EASE, InkButton } from "@/components/editorial/EditorialUI";

const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "Projects", to: "/projects" },
  { label: "Skills", to: "/skills" },
  { label: "About", to: "/about" },
  { label: "Resume", to: "/resume" },
  { label: "Blog", to: "/blog" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const menuId = useId();

  useEffect(() => {
    if (!menuOpen) return;

    const root = document.documentElement;
    const prevOverflow = root.style.overflow;
    root.style.overflow = "hidden";

    const onKeyDown = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      root.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  return (
    <header className="ed-header">
      <div className="ed-wrap">
        <nav aria-label="Main" className="ed-nav">
          <button
            type="button"
            className="ed-nav-menu-btn"
            aria-expanded={menuOpen}
            aria-controls={menuId}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <XIcon size={20} strokeWidth={2} /> : <MenuIcon size={20} strokeWidth={2} />}
            <span>{menuOpen ? "Close" : "Menu"}</span>
          </button>

          <ul className="ed-nav-links">
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.to === "/"}
                  className="ed-nav-link"
                >
                  <span className="ed-roll">
                    <span>{link.label}</span>
                    <span aria-hidden>{link.label}</span>
                  </span>
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="ed-nav-cta">
            <InkButton label="Contact" to="/contact" icon="up-right" />
          </div>
        </nav>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <m.div
            id={menuId}
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            className="ed-nav-fullscreen"
            initial={reduceMotion ? false : { opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -16 }}
            transition={{ duration: 0.3, ease: EASE }}
          >
            <div className="ed-nav-fullscreen-top">
              <span className="ed-nav-fullscreen-label">Menu</span>
              <button
                type="button"
                className="ed-nav-fullscreen-close"
                aria-label="Close menu"
                onClick={() => setMenuOpen(false)}
              >
                <XIcon size={22} strokeWidth={2} />
              </button>
            </div>

            <ul className="ed-nav-fullscreen-list">
              {NAV_LINKS.map((link, idx) => (
                <m.li
                  key={link.to}
                  initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={
                    reduceMotion
                      ? { duration: 0 }
                      : { delay: 0.04 * idx, duration: 0.35, ease: EASE }
                  }
                >
                  <NavLink
                    to={link.to}
                    end={link.to === "/"}
                    className="ed-nav-fullscreen-link"
                    onClick={() => setMenuOpen(false)}
                  >
                    {({ isActive }) => (
                      <>
                        {isActive && <span aria-hidden className="ed-nav-fullscreen-dot" />}
                        <span>{link.label}</span>
                      </>
                    )}
                  </NavLink>
                </m.li>
              ))}
            </ul>

            <div className="ed-nav-fullscreen-cta" onClick={() => setMenuOpen(false)}>
              <InkButton label="Contact" to="/contact" icon="up-right" />
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  );
}

import React, { useCallback, useEffect, useId, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, m, useReducedMotion } from "motion/react";
import { EASE, InkButton, useMediaQuery } from "@/components/editorial/EditorialUI";

const DESKTOP_LINKS = [
  { label: "Home", to: "/" },
  { label: "Projects", to: "/projects" },
  { label: "Gallery", to: "/gallery" },
  { label: "Skills", to: "/skills" },
  { label: "About", to: "/about" },
  { label: "Resume", to: "/resume" },
  { label: "Blog", to: "/blog" },
];

const MOBILE_ALL_LINKS = [
  { label: "Home", to: "/" },
  { label: "Projects", to: "/projects" },
  { label: "Skills", to: "/skills" },
  { label: "About", to: "/about" },
  { label: "Resume", to: "/resume" },
  { label: "Blog", to: "/blog" },
  { label: "Gallery", to: "/gallery" },
  { label: "Certificates", to: "/certificates" },
  { label: "Contact", to: "/contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [navHidden, setNavHidden] = useState(false);
  const reduceMotion = useReducedMotion();
  const isMobileTablet = useMediaQuery("(max-width: 1023px)");
  const { pathname } = useLocation();
  const menuId = useId();

  const lastScrollYRef = useRef(0);
  const hasHistoryEntryRef = useRef(false);
  const navigatedRef = useRef(false);

  const closeMenu = useCallback((didNavigate = false) => {
    navigatedRef.current = didNavigate;
    setMenuOpen(false);
    if (!didNavigate && hasHistoryEntryRef.current) {
      hasHistoryEntryRef.current = false;
      window.history.back();
    } else if (didNavigate) {
      hasHistoryEntryRef.current = false;
    }
  }, []);

  // Reset mobile visibility and ensure drawer closes on route change
  useEffect(() => {
    setNavHidden(false);
    setMenuOpen(false);
    hasHistoryEntryRef.current = false;
  }, [pathname]);

  // Hide mobile/tablet fixed bar on scroll down, reveal on scroll up
  useEffect(() => {
    if (!isMobileTablet) {
      setNavHidden(false);
      return;
    }

    lastScrollYRef.current = window.scrollY || 0;
    let ticking = false;

    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        ticking = false;
        if (menuOpen) {
          setNavHidden(false);
          return;
        }
        const currentY = Math.max(0, window.scrollY || 0);
        const delta = currentY - lastScrollYRef.current;

        if (currentY <= 28) {
          setNavHidden(false);
        } else if (delta > 6 && currentY > 72) {
          setNavHidden(true);
        } else if (delta < -4) {
          setNavHidden(false);
        }
        lastScrollYRef.current = currentY;
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isMobileTablet, menuOpen]);

  // Lock page scroll while open, restore cleanly, handle Escape and browser Back button
  useEffect(() => {
    if (!menuOpen) return;

    navigatedRef.current = false;
    const savedY = window.scrollY || 0;
    const html = document.documentElement;
    const body = document.body;

    const prevHtmlOverflow = html.style.overflow;
    const prevBodyOverflow = body.style.overflow;
    const prevBodyPosition = body.style.position;
    const prevBodyTop = body.style.top;
    const prevBodyLeft = body.style.left;
    const prevBodyRight = body.style.right;

    html.style.overflow = "hidden";
    body.style.overflow = "hidden";
    body.style.position = "fixed";
    body.style.top = `-${savedY}px`;
    body.style.left = "0";
    body.style.right = "0";

    if (!hasHistoryEntryRef.current) {
      window.history.pushState({ edNavMenuOpen: true }, "", window.location.href);
      hasHistoryEntryRef.current = true;
    }

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        closeMenu(false);
      }
    };

    const onPopState = () => {
      if (hasHistoryEntryRef.current) {
        hasHistoryEntryRef.current = false;
        navigatedRef.current = false;
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("popstate", onPopState);

    return () => {
      html.style.overflow = prevHtmlOverflow;
      body.style.overflow = prevBodyOverflow;
      body.style.position = prevBodyPosition;
      body.style.top = prevBodyTop;
      body.style.left = prevBodyLeft;
      body.style.right = prevBodyRight;
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("popstate", onPopState);

      if (!navigatedRef.current) {
        window.scrollTo(0, savedY);
      } else {
        window.scrollTo(0, 0);
      }
    };
  }, [menuOpen, closeMenu]);

  return (
    <>
      <header
        className={`ed-header${isMobileTablet && navHidden && !menuOpen ? " is-hidden" : ""}${
          menuOpen ? " is-menu-open" : ""
        }${reduceMotion ? " is-reduced-motion" : ""}`}
      >
        <div className="ed-wrap">
          <nav aria-label="Main" className="ed-nav">
            <Link
              to="/"
              className="ed-nav-brand"
              onClick={() => {
                if (menuOpen) closeMenu(true);
              }}
            >
              <span>Shanmukha</span>
              <span aria-hidden className="ed-nav-brand-dot" />
            </Link>

            <ul className="ed-nav-links">
              {DESKTOP_LINKS.map((link) => (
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

            <button
              type="button"
              className={`ed-nav-menu-btn${menuOpen ? " is-open" : ""}`}
              aria-expanded={menuOpen}
              aria-controls={menuId}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => {
                if (menuOpen) {
                  closeMenu(false);
                } else {
                  setNavHidden(false);
                  setMenuOpen(true);
                }
              }}
            >
              <span aria-hidden className="ed-hamburger">
                <span className="ed-hamburger-line ed-hamburger-line--top" />
                <span className="ed-hamburger-line ed-hamburger-line--mid" />
                <span className="ed-hamburger-line ed-hamburger-line--bot" />
              </span>
            </button>
          </nav>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <m.div
            id={menuId}
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            className="ed-nav-fullscreen"
            style={{ transformOrigin: "top center" }}
            initial={
              reduceMotion
                ? false
                : {
                    opacity: 0,
                    transform: "perspective(1200px) rotateX(-16deg) scale(0.96) translateY(-16px)",
                  }
            }
            animate={{
              opacity: 1,
              transform: "perspective(1200px) rotateX(0deg) scale(1) translateY(0px)",
            }}
            exit={
              reduceMotion
                ? { opacity: 0 }
                : {
                    opacity: 0,
                    transform: "perspective(1200px) rotateX(-12deg) scale(0.97) translateY(-12px)",
                  }
            }
            transition={reduceMotion ? { duration: 0.12 } : { duration: 0.36, ease: EASE }}
          >
            <div className="ed-nav-fullscreen-inner">
              <span className="ed-nav-fullscreen-label">Navigate · All Pages</span>

              <ul className="ed-nav-fullscreen-list">
                {MOBILE_ALL_LINKS.map((link, idx) => (
                  <m.li
                    key={link.to}
                    style={{ transformPerspective: 850, transformOrigin: "center top" }}
                    initial={reduceMotion ? false : { opacity: 0, rotateX: -55, y: 14 }}
                    animate={{ opacity: 1, rotateX: 0, y: 0 }}
                    transition={
                      reduceMotion
                        ? { duration: 0 }
                        : { delay: 0.035 * idx + 0.06, duration: 0.38, ease: EASE }
                    }
                  >
                    <NavLink
                      to={link.to}
                      end={link.to === "/"}
                      className="ed-nav-fullscreen-link"
                      onClick={() => closeMenu(true)}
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
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { PageHeader, useMediaQuery } from "@/components/editorial/EditorialUI";
import Coverflow3D from "@/components/editorial/Coverflow3D";
import "../CSS/Gallery.css";

const IMAGES = {
  personal: [
    {
      id: 1,
      caption: "Exploring the historic vibes of Golconda Fort 🏰✨ Travel, culture, and inspiration in one place.",
      photos: ["/gallery/golconda1.jpg"],
    },
    {
      id: 2,
      caption: "Walking through history at Golconda 🧭 A refreshing escape that fuels creativity.",
      photos: ["/gallery/golconda2.jpg"],
    },
    {
      id: 3,
      caption: "Golconda Fort visit 🏰 Capturing moments where heritage meets passion for travel.",
      photos: ["/gallery/golconda3.jpg"],
    },
    {
      id: 5,
      caption: "Rameswaram vibes 🌊🛕 A calm mind and grateful heart after this sacred visit.",
      photos: ["/gallery/rameswaram2.jpg"],
    },
    {
      id: 4,
      caption: "Spiritual journey to Rameswaram Temple 🛕✨ Finding peace and positive energy.",
      photos: ["/gallery/rameswaram1.jpg"],
    },
    {
      id: 6,
      caption: "Blessed moments at Rameswaram 🛕 Traveling teaches balance between life and work.",
      photos: ["/gallery/rameswaram3.jpg"],
    },
    {
      id: 7,
      caption: "NCC journey 🇮🇳 Learning leadership, discipline, and teamwork through real-world training experiences.",
      photos: ["/gallery/ncc1.jpg"],
    },
    {
      id: 9,
      caption: "NCC Camp Leadership 🏕️ Leading with responsibility, teamwork, and discipline during training camps.",
      photos: ["/gallery/ncc-camp.jpeg"],
    },
    {
      id: 10,
      caption: "Stronger together 🤝 Moments with friends that taught unity, discipline, and lifelong teamwork.",
      photos: ["/gallery/friends-unity.jpeg"],
    },
  ],
  projects: [
    {
      id: 1,
      caption:
        "🎓 MCA Study Hub – Full-stack academic platform for accessing notes and previous-year papers with JWT auth, admin dashboard, cloud PDFs, and dark/light mode.",
      photos: [
        "/gallery/mcastudy1.png",
        "/gallery/mcastudy2.png",
        "/gallery/mcastudy3.png",
        "/gallery/mcastudy4.png",
      ],
    },
    {
      id: 2,
      caption:
        "⚡ Smart EV Station Locator – Python full-stack app to search nearby charging stations, view availability, and manage stations via Django Admin.",
      photos: [
        "/gallery/ev1.jpg",
        "/gallery/ev2.jpg",
        "/gallery/ev3.jpg",
        "/gallery/ev4.jpg",
      ],
    },
    {
      id: 3,
      caption:
        "🍽 Smart Canteen Menu System – Django full-stack ordering system with cart, authentication, admin CRUD, analytics, and production deployment.",
      photos: [
        "/gallery/canteen1.jpg",
        "/gallery/canteen2.jpg",
        "/gallery/canteen3.jpg",
        "/gallery/canteen4.jpg",
      ],
    },
    {
      id: 4,
      caption:
        "💼 Personal Portfolio – React-based responsive portfolio showcasing projects, skills, and animations using Framer Motion.",
      photos: [
        "/gallery/portfolio1.png",
        "/gallery/portfolio2.png",
        "/gallery/portfolio3.png",
        "/gallery/portfolio4.png",
      ],
    },
  ],
  achievements: [
    {
      id: 1,
      caption: "🥈 Won 2nd Prize in Webathon conducted by 10Coders for building a full-stack web application.",
      photos: ["/gallery/webathon.jpg"],
    },
    {
      id: 2,
      caption: "🥈 Secured 2nd Prize in Coding Challenge for problem-solving and algorithmic skills.",
      photos: ["/gallery/codingchallenge.png"],
    },
  ],
};

const pageVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      when: "beforeChildren",
      staggerChildren: 0.2,
      duration: 0.8,
      ease: "easeOut",
    },
  },
};

const childVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const tabContentVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: "easeOut" },
  },
  exit: { opacity: 0, y: -30, scale: 0.98, transition: { duration: 0.4 } },
};

export default function Gallery() {
  const [tab, setTab] = useState("personal");
  const [zoom, setZoom] = useState({ img: null, post: null, index: 0 });
  const isMobileTablet = useMediaQuery("(max-width: 1023px)");
  const modalTouchRef = useRef(null);

  const openZoom = (post, index) =>
    setZoom({ img: post.photos[index], post, index });

  const closeZoom = () => setZoom({ img: null, post: null, index: 0 });

  const nextImage = () => {
    if (!zoom.post) return;
    const nextIndex = (zoom.index + 1) % zoom.post.photos.length;
    setZoom({ ...zoom, img: zoom.post.photos[nextIndex], index: nextIndex });
  };

  const prevImage = () => {
    if (!zoom.post) return;
    const prevIndex =
      (zoom.index - 1 + zoom.post.photos.length) % zoom.post.photos.length;
    setZoom({ ...zoom, img: zoom.post.photos[prevIndex], index: prevIndex });
  };

  useEffect(() => {
    if (!zoom.img) return;
    const onKeyDown = (event) => {
      if (event.key === "Escape") closeZoom();
      if (event.key === "ArrowRight") nextImage();
      if (event.key === "ArrowLeft") prevImage();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [zoom]);

  const zoomOverlay = (
    <AnimatePresence>
      {zoom.img && (
        <motion.div
          className="zoom-overlay ed-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Gallery image viewer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={closeZoom}
          onTouchStart={(e) => {
            const t = e.touches[0];
            if (t) modalTouchRef.current = { x: t.clientX, y: t.clientY };
          }}
          onTouchEnd={(e) => {
            const start = modalTouchRef.current;
            const t = e.changedTouches[0];
            modalTouchRef.current = null;
            if (!start || !t || !zoom.post || zoom.post.photos.length <= 1) return;
            const dx = t.clientX - start.x;
            const dy = t.clientY - start.y;
            if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.2) {
              if (dx < 0) nextImage();
              else prevImage();
            }
          }}
        >
          <motion.img
            key={zoom.img}
            src={zoom.img}
            alt="zoom"
            className="zoom-img"
            initial={{ scale: 0.92, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.92, opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
          />

          {zoom.post?.photos.length > 1 && (
            <>
              <button
                type="button"
                className="nav-btn left ed-lightbox-btn"
                aria-label="Previous photo"
                onClick={(e) => {
                  e.stopPropagation();
                  prevImage();
                }}
              >
                <ChevronLeft size={28} />
              </button>
              <button
                type="button"
                className="nav-btn right ed-lightbox-btn"
                aria-label="Next photo"
                onClick={(e) => {
                  e.stopPropagation();
                  nextImage();
                }}
              >
                <ChevronRight size={28} />
              </button>
            </>
          )}
          <button
            type="button"
            className="close-btn ed-lightbox-close"
            aria-label="Close image viewer"
            onClick={(e) => {
              e.stopPropagation();
              closeZoom();
            }}
          >
            <X size={24} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );

  if (isMobileTablet) {
    return (
      <section className="ed-page" id="gallery">
        <div className="ed-wrap">
          <PageHeader
            role="Visual Archive"
            firstWord="My"
            restTitle="Gallery"
            description="Moments from travel, builds, NCC leadership, and hackathons."
          />

          <div className="ed-tabs" role="tablist" aria-label="Gallery categories">
            {["personal", "projects", "achievements"].map((type) => (
              <button
                key={type}
                type="button"
                role="tab"
                aria-selected={tab === type}
                className={`ed-tab${tab === type ? " is-active" : ""}`}
                onClick={() => setTab(type)}
              >
                {type.charAt(0).toUpperCase() + type.slice(1)}
              </button>
            ))}
          </div>

          <Coverflow3D
            items={IMAGES[tab]}
            getKey={(post) => `${tab}-${post.id}`}
            ariaLabel={`${tab} gallery coverflow`}
            onActivateCenter={(post) => openZoom(post, 0)}
            renderSlide={(post, idx) => (
              <div className="ed-cf-card">
                <div className="ed-cf-media">
                  <img
                    src={post.photos[0]}
                    alt={post.caption}
                    loading="lazy"
                    decoding="async"
                    className="ed-cf-img"
                  />
                  {post.photos.length > 1 && (
                    <span className="ed-cf-badge">{post.photos.length} photos</span>
                  )}
                </div>
                <div className="ed-cf-body">
                  <span className="ed-cf-index">
                    {tab} · {String(idx + 1).padStart(2, "0")}
                  </span>
                  <p className="ed-cf-caption">{post.caption}</p>
                </div>
              </div>
            )}
          />
        </div>
        {zoomOverlay}
      </section>
    );
  }

  return (
    <motion.section
      className="gallery-container"
      variants={pageVariants}
      initial="hidden"
      animate="visible"
      exit="hidden"
    >
      <motion.h2 className="gallery-title" variants={childVariants}>
        Gallery
      </motion.h2>

      <motion.div className="tab-buttons" variants={childVariants}>
        {["personal", "projects", "achievements"].map((type) => (
          <motion.button
            key={type}
            className={`tab ${tab === type ? "active" : ""}`}
            onClick={() => setTab(type)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {type.charAt(0).toUpperCase() + type.slice(1)}
          </motion.button>
        ))}
      </motion.div>

      <AnimatePresence mode="wait">
        <motion.div
          key={tab}
          className="post-feed"
          variants={tabContentVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
        >
          {IMAGES[tab].map((post) => (
            <motion.div
              key={post.id}
              className="post-card"
              variants={childVariants}
              whileHover={{ y: -4 }}
            >
              <p className="caption">{post.caption}</p>
              <div
                className={`photo-grid ${
                  post.photos.length > 1 ? "multi" : "single"
                }`}
              >
                {post.photos.map((src, i) => (
                  <motion.div
                    key={i}
                    className="photo-item"
                    whileHover={{ scale: 1.05 }}
                    transition={{ type: "spring", stiffness: 250 }}
                    onClick={() => openZoom(post, i)}
                  >
                    <img src={src} alt="gallery" />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>

      {zoomOverlay}
    </motion.section>
  );
}

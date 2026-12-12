import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { PageHeader, useMediaQuery } from "@/components/editorial/EditorialUI";
import Coverflow3D from "@/components/editorial/Coverflow3D";
import { Endless } from "@/components/ui/endless";
import {
  ALL_GALLERY_IMAGES,
  GALLERY_POSTS,
  GALLERY_TABS,
} from "../data/galleryImages";
import "../CSS/Gallery.css";

const HaloRingHero = React.lazy(() =>
  import("@/components/ui/halo-ring-hero")
);

const HALO_GALLERY_CARDS = ALL_GALLERY_IMAGES.slice(0, 32).map((photo) => ({
  src: photo.src,
  alt: photo.alt,
  title: photo.title,
  avifSrcSet: photo.avifSrcSet,
  webpSrcSet: photo.webpSrcSet,
}));

const HALO_HEADLINE = [
  [
    { text: "I build " },
    { text: "web apps", underline: true },
    { text: " and " },
    { text: "Python projects", underline: true },
  ],
  [
    { text: "Explore my " },
    { text: "gallery", underline: true },
    { text: " and " },
    { text: "get in touch", underline: true },
    { text: "." },
  ],
];

const HALO_STATS = [
  { value: 7, label: "Projects" },
  { value: 9, label: "Certificates" },
  {
    value: ALL_GALLERY_IMAGES.filter(
      (photo) => photo.category === "Technology & Industry Events"
    ).length,
    label: "Event Photos",
  },
];

const DESKTOP_SINGLE_SIZES =
  "(max-width: 639px) calc(100vw - 48px), (max-width: 1023px) calc(50vw - 48px), 380px";
const DESKTOP_MULTI_SIZES = "(max-width: 639px) calc(50vw - 32px), 380px";
const COVERFLOW_SIZES = "(max-width: 639px) 78vw, 420px";
const ZOOM_SIZES = "(max-width: 1200px) 90vw, 1400px";

const tabContentVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.28, ease: "easeOut" },
  },
  exit: { opacity: 0, y: -12, transition: { duration: 0.2 } },
};

function ResponsivePicture({
  photo,
  sizes,
  pictureClassName = "gallery-picture",
  imgClassName,
  loading = "lazy",
  fetchPriority,
}) {
  return (
    <picture className={pictureClassName}>
      {photo.avifSrcSet && (
        <source type="image/avif" srcSet={photo.avifSrcSet} sizes={sizes} />
      )}
      {photo.webpSrcSet && (
        <source type="image/webp" srcSet={photo.webpSrcSet} sizes={sizes} />
      )}
      <img
        src={photo.src}
        alt={photo.alt}
        title={photo.title}
        width={photo.width}
        height={photo.height}
        loading={loading}
        decoding="async"
        className={imgClassName}
        {...(fetchPriority ? { fetchpriority: fetchPriority } : {})}
      />
    </picture>
  );
}

export default function Gallery() {
  const [tab, setTab] = useState("all");
  const [zoom, setZoom] = useState({ img: null, post: null, index: 0 });
  const isMobileTablet = useMediaQuery("(max-width: 1023px)");
  const modalTouchRef = useRef(null);

  const filteredPosts = useMemo(() => {
    if (tab === "all") return GALLERY_POSTS;
    return GALLERY_POSTS.filter((post) => post.tab === tab);
  }, [tab]);

  const openZoom = (post, index) =>
    setZoom({ img: post.photos[index], post, index });

  const openHaloImage = (card) => {
    const post = GALLERY_POSTS.find((item) =>
      item.photos.some((photo) => photo.src === card.src)
    );
    if (!post) {
      console.error(`Could not find a gallery post for image: ${card.src}`);
      return;
    }

    const photoIndex = post.photos.findIndex((photo) => photo.src === card.src);
    if (photoIndex < 0) {
      console.error(`Could not find the gallery image in its post: ${card.src}`);
      return;
    }
    openZoom(post, photoIndex);
  };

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
          transition={{ duration: 0.25 }}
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
          <div className="zoom-figure" onClick={(e) => e.stopPropagation()}>
            <motion.div
              key={zoom.img.src}
              className="zoom-media"
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.22 }}
            >
              <ResponsivePicture
                photo={zoom.img}
                sizes={ZOOM_SIZES}
                pictureClassName="zoom-picture"
                imgClassName="zoom-img"
                loading="eager"
                fetchPriority="high"
              />
            </motion.div>
            {zoom.post?.caption && (
              <p className="zoom-caption">{zoom.post.caption}</p>
            )}
          </div>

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

  const haloRingHero = (
    <React.Suspense
      fallback={
        <div className="halo-ring-hero-fallback" aria-hidden="true" />
      }
    >
      <HaloRingHero
        height="100svh"
        name="Shanmukh"
        nameSuffix=""
        loadingLabel="Loading gallery"
        cards={HALO_GALLERY_CARDS}
        onOpenImage={openHaloImage}
        links={[]}
        headline={HALO_HEADLINE}
        stats={HALO_STATS}
      />
    </React.Suspense>
  );

  if (isMobileTablet) {
    return (
      <>
        <Endless images={ALL_GALLERY_IMAGES} />
        <section className="ed-page" id="gallery">
        <div className="ed-wrap">
          <PageHeader
            role="Visual Archive"
            firstWord="My"
            restTitle="Gallery"
            description="Photographs across technology exhibitions, NCC leadership camps, travel, achievements, and software projects."
          />

          <div className="ed-tabs" role="tablist" aria-label="Gallery categories">
            {GALLERY_TABS.map(({ id, label }) => (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={tab === id}
                className={`ed-tab${tab === id ? " is-active" : ""}`}
                onClick={() => setTab(id)}
              >
                {label}
              </button>
            ))}
          </div>

          {haloRingHero}

          <Coverflow3D
            items={filteredPosts}
            getKey={(post) => post.id}
            ariaLabel="Portfolio photo gallery carousel"
            onActivateCenter={(post) => openZoom(post, 0)}
            renderSlide={(post, idx) => {
              const leadPhoto = post.photos[0];
              return (
                <div className="ed-cf-card">
                  <div className="ed-cf-media">
                    <ResponsivePicture
                      photo={leadPhoto}
                      sizes={COVERFLOW_SIZES}
                      pictureClassName="ed-cf-picture"
                      imgClassName="ed-cf-img"
                      loading={idx === 0 ? "eager" : "lazy"}
                      fetchPriority={idx === 0 ? "high" : "low"}
                    />
                    {post.photos.length > 1 && (
                      <span className="ed-cf-badge">
                        {post.photos.length} photos
                      </span>
                    )}
                  </div>
                  <div className="ed-cf-body">
                    <span className="ed-cf-index">
                      {post.category} · {String(idx + 1).padStart(2, "0")}
                    </span>
                    <p className="ed-cf-caption">{post.caption}</p>
                  </div>
                </div>
              );
            }}
          />
        </div>
        {zoomOverlay}
      </section>
      </>
    );
  }

  let runningImageIndex = 0;

  return (
    <>
      <Endless images={ALL_GALLERY_IMAGES} />
      <section className="gallery-container" id="gallery" aria-labelledby="gallery-heading">
      <header className="gallery-header">
        <h1 id="gallery-heading" className="gallery-title">
          Gallery
        </h1>
        <p className="gallery-subtitle">
          Photographs of Shanmukha Penta across technology exhibitions, NCC leadership camps, travel, awards, and full-stack software projects.
        </p>
      </header>

      <div className="tab-buttons" role="tablist" aria-label="Gallery categories">
        {GALLERY_TABS.map(({ id, label }) => (
          <motion.button
            key={id}
            type="button"
            role="tab"
            aria-selected={tab === id}
            className={`tab ${tab === id ? "active" : ""}`}
            onClick={() => setTab(id)}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
          >
            {label}
          </motion.button>
        ))}
      </div>

      {haloRingHero}

      <AnimatePresence mode="wait">
        <motion.div
          key={tab}
          className="post-feed"
          variants={tabContentVariants}
          initial={false}
          animate="visible"
          exit="exit"
        >
          {filteredPosts.map((post) => {
            const isSingle = post.photos.length === 1;
            const photoSizes = isSingle
              ? DESKTOP_SINGLE_SIZES
              : DESKTOP_MULTI_SIZES;

            return (
              <motion.figure
                key={post.id}
                className={`post-card${isSingle ? "" : " post-card-wide"}`}
                whileHover={{ y: -4 }}
              >
                <div className="post-meta">
                  <span className="post-category">{post.category}</span>
                  <h2 className="post-title">{post.title}</h2>
                </div>

                <div className={`photo-grid ${isSingle ? "single" : "multi"}`}>
                  {post.photos.map((photo, i) => {
                    const currentIdx = runningImageIndex;
                    runningImageIndex += 1;
                    const loadingMode = currentIdx < 6 ? "eager" : "lazy";
                    const priority = currentIdx === 0 ? "high" : undefined;

                    return (
                      <button
                        key={photo.src}
                        type="button"
                        className="photo-item"
                        style={{
                          aspectRatio: `${photo.width} / ${photo.height}`,
                        }}
                        aria-label={`View ${photo.title}`}
                        onClick={() => openZoom(post, i)}
                      >
                        <ResponsivePicture
                          photo={photo}
                          sizes={photoSizes}
                          loading={loadingMode}
                          fetchPriority={priority}
                        />
                      </button>
                    );
                  })}
                </div>

                <figcaption className="caption">{post.caption}</figcaption>
              </motion.figure>
            );
          })}
        </motion.div>
      </AnimatePresence>

      {zoomOverlay}
    </section>
    </>
  );
}

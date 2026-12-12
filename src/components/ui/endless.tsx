import React, { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import "@/CSS/Endless.css";

export interface EndlessImageItem {
  src: string;
  avifSrcSet?: string;
  webpSrcSet?: string;
  width: number;
  height: number;
  title?: string;
  alt?: string;
}

export interface EndlessProps {
  images: EndlessImageItem[];
  heading?: string;
  subtitle?: string;
  duration?: number;
  farZ?: number;
  nearZ?: number;
  rotationDeg?: number;
  fadeIn?: number;
  fadeOut?: number;
  className?: string;
}

const CORRIDOR_SIZES = "(max-width: 639px) 150px, (max-width: 1023px) 200px, 270px";
const VISIBLE_CONCURRENCY = 12;

function getViewportLayout(width: number) {
  if (width < 640) {
    return { spreadX: 98, spreadY: 28, panelScale: 0.56 };
  }
  if (width < 1024) {
    return { spreadX: 185, spreadY: 46, panelScale: 0.78 };
  }
  return { spreadX: Math.min(340, Math.max(250, width * 0.23)), spreadY: 70, panelScale: 1 };
}

function getPanelBaseSize(imgWidth: number, imgHeight: number) {
  const ratio = imgWidth / Math.max(1, imgHeight);
  if (ratio >= 1.25) {
    return { width: 280, height: Math.round(280 / ratio) };
  }
  if (ratio <= 0.85) {
    return { width: 205, height: Math.round(205 / ratio) };
  }
  return { width: 230, height: Math.round(230 / ratio) };
}

function subscribeReducedMotion(callback: () => void) {
  if (typeof window === "undefined" || !window.matchMedia) return () => {};
  const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function Endless({
  images,
  heading = "Through My Lens",
  subtitle = "Personal moments, technology, travel and achievements.",
  duration = 16,
  farZ = -2400,
  nearZ = 780,
  rotationDeg = 24,
  fadeIn = 0.06,
  fadeOut = 0.04,
  className = "",
}: EndlessProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const panelRefs = useRef<(HTMLElement | null)[]>([]);
  const layoutRef = useRef(getViewportLayout(1280));
  const [reducedMotion, setReducedMotion] = useState(getReducedMotionSnapshot);

  useEffect(() => {
    setReducedMotion(getReducedMotionSnapshot());
    return subscribeReducedMotion(() => setReducedMotion(getReducedMotionSnapshot()));
  }, []);

  const panelConfigs = useMemo(() => {
    const count = images.length;
    const slotSpacing = duration / Math.min(VISIBLE_CONCURRENCY, Math.max(1, count));
    const loopDuration = Math.max(duration, count * slotSpacing);

    return images.map((img, i) => {
      const side = i % 2 === 0 ? -1 : 1;
      const base = getPanelBaseSize(img.width, img.height);
      const jitterX = (((i * 29) % 5) - 2) * 18;
      const waveY = (((i * 43) % 7) - 3) / 3; // [-1, 1]
      return {
        img,
        side,
        baseWidth: base.width,
        baseHeight: base.height,
        jitterX,
        waveY,
        offset: i * slotSpacing,
        loopDuration,
      };
    });
  }, [images, duration]);

  useEffect(() => {
    if (reducedMotion || panelConfigs.length === 0) return undefined;

    const sectionEl = sectionRef.current;
    if (!sectionEl) return undefined;

    const updateLayout = () => {
      const width = sectionEl.clientWidth || window.innerWidth;
      layoutRef.current = getViewportLayout(width);
    };
    updateLayout();

    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(updateLayout)
        : null;
    resizeObserver?.observe(sectionEl);

    let isInViewport = true;
    const loopDuration = panelConfigs[0].loopDuration;
    const zSpan = nearZ - farZ;

    const playhead = { elapsed: 0 };

    const applyFrame = () => {
      const { spreadX, spreadY, panelScale } = layoutRef.current;
      const clock = playhead.elapsed;

      for (let i = 0; i < panelConfigs.length; i += 1) {
        const el = panelRefs.current[i];
        if (!el) continue;

        const cfg = panelConfigs[i];
        const raw =
          (((clock - cfg.offset) % cfg.loopDuration) + cfg.loopDuration) %
          cfg.loopDuration;

        if (raw > duration) {
          if (el.style.visibility !== "hidden") {
            el.style.opacity = "0";
            el.style.visibility = "hidden";
          }
          continue;
        }

        const p = raw / duration;
        let opacity = 1;
        if (fadeIn > 0 && p < fadeIn) {
          opacity = p / fadeIn;
        } else if (fadeOut > 0 && p > 1 - fadeOut) {
          opacity = (1 - p) / fadeOut;
        }

        const x = cfg.side * spreadX + cfg.jitterX * panelScale;
        const y = cfg.waveY * spreadY;
        const z = farZ + zSpan * p;
        const rotY = cfg.side === -1 ? rotationDeg : -rotationDeg;

        el.style.visibility = opacity <= 0.005 ? "hidden" : "visible";
        el.style.opacity = opacity.toFixed(3);
        el.style.transform = `translate3d(calc(-50% + ${x.toFixed(1)}px), calc(-50% + ${y.toFixed(1)}px), ${z.toFixed(1)}px) rotateY(${rotY}deg) scale(${panelScale})`;
      }
    };

    const ctx = gsap.context(() => {
      const tween = gsap.to(playhead, {
        elapsed: loopDuration,
        duration: loopDuration,
        ease: "none",
        repeat: -1,
        onUpdate: applyFrame,
      });

      // Pre-populate the corridor immediately on frame 1
      tween.totalTime(duration + loopDuration);
      applyFrame();

      const syncPlayback = () => {
        const shouldPlay = isInViewport && !document.hidden;
        if (shouldPlay) {
          tween.play();
        } else {
          tween.pause();
        }
      };

      const intersectionObserver =
        typeof IntersectionObserver !== "undefined"
          ? new IntersectionObserver(
              (entries) => {
                const entry = entries[0];
                if (!entry) return;
                isInViewport = entry.isIntersecting;
                syncPlayback();
              },
              { threshold: 0.05 }
            )
          : null;
      intersectionObserver?.observe(sectionEl);

      document.addEventListener("visibilitychange", syncPlayback);

      return () => {
        intersectionObserver?.disconnect();
        document.removeEventListener("visibilitychange", syncPlayback);
      };
    }, sectionRef);

    return () => {
      resizeObserver?.disconnect();
      ctx.revert();
    };
  }, [panelConfigs, reducedMotion, duration, farZ, nearZ, rotationDeg, fadeIn, fadeOut]);

  if (images.length === 0) return null;

  // Determine which initial corridor slots appear closest on load for eager priority
  const initialActiveIndices = new Set<number>();
  if (!reducedMotion && panelConfigs.length > 0) {
    for (let i = 0; i < panelConfigs.length; i += 1) {
      const cfg = panelConfigs[i];
      const raw =
        (((duration - cfg.offset) % cfg.loopDuration) + cfg.loopDuration) %
        cfg.loopDuration;
      if (raw <= duration && initialActiveIndices.size < 6) {
        initialActiveIndices.add(i);
      }
    }
  }

  return (
    <section
      ref={sectionRef}
      className={`endless-section${className ? ` ${className}` : ""}`}
      aria-labelledby="endless-corridor-heading"
    >
      <header className="endless-header">
        <h2 id="endless-corridor-heading" className="endless-heading">
          {heading}
        </h2>
        {subtitle && <p className="endless-subtitle">{subtitle}</p>}
      </header>

      {reducedMotion ? (
        <div className="endless-static-grid" aria-hidden="true">
          {images.slice(0, 12).map((img, i) => (
            <div
              key={img.src}
              className="endless-static-card"
              style={{ aspectRatio: `${img.width} / ${img.height}` }}
            >
              <picture className="endless-picture">
                {img.avifSrcSet && (
                  <source
                    type="image/avif"
                    srcSet={img.avifSrcSet}
                    sizes={CORRIDOR_SIZES}
                  />
                )}
                {img.webpSrcSet && (
                  <source
                    type="image/webp"
                    srcSet={img.webpSrcSet}
                    sizes={CORRIDOR_SIZES}
                  />
                )}
                <img
                  src={img.src}
                  alt=""
                  width={img.width}
                  height={img.height}
                  loading={i < 6 ? "eager" : "lazy"}
                  decoding="async"
                  className="endless-img"
                />
              </picture>
            </div>
          ))}
        </div>
      ) : (
        <div className="endless-stage" aria-hidden="true">
          <div className="endless-world">
            {panelConfigs.map((cfg, i) => (
              <div
                key={cfg.img.src}
                ref={(el) => {
                  panelRefs.current[i] = el;
                }}
                className="endless-panel"
                style={{
                  width: `${cfg.baseWidth}px`,
                  height: `${cfg.baseHeight}px`,
                }}
              >
                <picture className="endless-picture">
                  {cfg.img.avifSrcSet && (
                    <source
                      type="image/avif"
                      srcSet={cfg.img.avifSrcSet}
                      sizes={CORRIDOR_SIZES}
                    />
                  )}
                  {cfg.img.webpSrcSet && (
                    <source
                      type="image/webp"
                      srcSet={cfg.img.webpSrcSet}
                      sizes={CORRIDOR_SIZES}
                    />
                  )}
                  <img
                    src={cfg.img.src}
                    alt=""
                    width={cfg.img.width}
                    height={cfg.img.height}
                    loading={initialActiveIndices.has(i) ? "eager" : "lazy"}
                    decoding="async"
                    className="endless-img"
                  />
                </picture>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

export default Endless;

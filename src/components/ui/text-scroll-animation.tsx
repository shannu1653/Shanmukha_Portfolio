import React, { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import "@/CSS/TextScrollAnimation.css";

export interface TextScrollImage {
  src: string;
  avifSrcSet?: string;
  webpSrcSet?: string;
  width: number;
  height: number;
  alt?: string;
  title?: string;
}

export interface TextScrollAnimationProps {
  images: TextScrollImage[];
  name?: string;
  className?: string;
}

type CardLayout = {
  spreadX: number;
  spreadY: number;
  finalX: number;
  finalY: number;
  rotate: number;
  rotateX: number;
  rotateY: number;
  scale: number;
};

function getCardLayout(index: number, count: number): CardLayout {
  const viewportWidth =
    typeof window === "undefined" ? 1280 : window.innerWidth;
  const viewportHeight =
    typeof window === "undefined" ? 720 : window.innerHeight;
  const columns = viewportWidth < 640 ? 5 : viewportWidth < 1024 ? 7 : 9;
  const rows = Math.ceil(count / columns);
  const finalColumn = index % columns;
  const finalRow = Math.floor(index / columns);
  const finalWidth = viewportWidth < 640 ? 112 : viewportWidth < 1024 ? 132 : 138;
  const finalHeight = viewportWidth < 640 ? 82 : viewportWidth < 1024 ? 96 : 102;
  const gapX = viewportWidth < 640 ? 2 : 8;
  const gapY = viewportWidth < 640 ? 4 : 10;
  const gridWidth = columns * finalWidth + (columns - 1) * gapX;
  const gridHeight = rows * finalHeight + (rows - 1) * gapY;
  const finalX = finalColumn * (finalWidth + gapX) - gridWidth / 2 + finalWidth / 2;
  const finalY = finalRow * (finalHeight + gapY) - gridHeight / 2 + finalHeight / 2;
  const angle = (index * 137.508 * Math.PI) / 180;
  const ring = 34 + ((index * 47) % 58);
  const spreadX =
    viewportWidth < 640
      ? Math.cos(angle) * (Math.min(viewportWidth * 0.72, 320) * ring / 100)
      : Math.cos(angle) * (Math.min(viewportWidth * 0.44, 620) * ring / 100);
  const spreadY =
    viewportWidth < 640
      ? Math.sin(angle) * (Math.min(viewportHeight * 0.34, 260) * ring / 100)
      : Math.sin(angle) * (Math.min(viewportHeight * 0.42, 360) * ring / 100);

  return {
    spreadX,
    spreadY,
    finalX,
    finalY,
    rotate: ((index * 17) % 13) - 6,
    rotateX: index % 3 === 0 ? 7 : index % 3 === 1 ? -5 : 3,
    rotateY: index % 2 === 0 ? -9 : 9,
    scale: 0.78 + (index % 5) * 0.035,
  };
}

function ScrollCard({
  image,
  index,
  count,
  progress,
}: {
  image: TextScrollImage;
  index: number;
  count: number;
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
}) {
  const layout = getCardLayout(index, count);
  const stagger = Math.min(index * 0.004, 0.16);
  const start = 0.03 + stagger;
  const end = 0.72 + stagger * 0.35;
  const x = useTransform(progress, [0, start, end, 1], [layout.spreadX, layout.spreadX, layout.finalX, layout.finalX]);
  const y = useTransform(progress, [0, start, end, 1], [layout.spreadY, layout.spreadY, layout.finalY, layout.finalY]);
  const rotate = useTransform(progress, [0, end, 1], [layout.rotate, 0, 0]);
  const rotateX = useTransform(progress, [0, end, 1], [layout.rotateX, 0, 0]);
  const rotateY = useTransform(progress, [0, end, 1], [layout.rotateY, 0, 0]);
  const scale = useTransform(progress, [0, start, end, 1], [layout.scale, layout.scale, 1, 1]);
  const opacity = useTransform(progress, [0, Math.min(start + 0.08, 0.2), end, 1], [0.38, 0.78, 1, 1]);

  return (
    <motion.div
      className="text-scroll-card"
      style={{ x, y, rotate, rotateX, rotateY, scale, opacity }}
      aria-hidden="true"
    >
      <picture>
        {image.avifSrcSet && (
          <source type="image/avif" srcSet={image.avifSrcSet} sizes="138px" />
        )}
        {image.webpSrcSet && (
          <source type="image/webp" srcSet={image.webpSrcSet} sizes="138px" />
        )}
        <img
          src={image.src}
          alt=""
          width={image.width}
          height={image.height}
          loading={index < 12 ? "eager" : "lazy"}
          decoding="async"
        />
      </picture>
    </motion.div>
  );
}

export function TextScrollAnimation({
  images,
  name = "SHANMUKH",
  className = "",
}: TextScrollAnimationProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const nameScale = useTransform(scrollYProgress, [0.42, 0.82, 1], [0.82, 1.08, 1]);
  const nameOpacity = useTransform(scrollYProgress, [0.42, 0.58, 1], [0, 1, 1]);
  const auraOpacity = useTransform(scrollYProgress, [0, 0.55, 1], [0.16, 0.75, 0.42]);

  if (images.length === 0) return null;

  return (
    <section
      ref={sectionRef}
      className={`text-scroll-section${reducedMotion ? " is-reduced-motion" : ""}${className ? ` ${className}` : ""}`}
      aria-label="Scroll-driven converging gallery animation"
    >
      <div className="text-scroll-sticky">
        <motion.div className="text-scroll-aura" style={{ opacity: auraOpacity }} aria-hidden="true" />
        <div className="text-scroll-stage" aria-hidden="true">
          {images.map((image, index) =>
            reducedMotion ? (
              <div
                key={image.src}
                className="text-scroll-card text-scroll-card-static"
                style={
                  {
                    "--static-x": `${getCardLayout(index, images.length).finalX}px`,
                    "--static-y": `${getCardLayout(index, images.length).finalY}px`,
                  } as React.CSSProperties
                }
              >
                <picture>
                  {image.avifSrcSet && (
                    <source type="image/avif" srcSet={image.avifSrcSet} sizes="138px" />
                  )}
                  {image.webpSrcSet && (
                    <source type="image/webp" srcSet={image.webpSrcSet} sizes="138px" />
                  )}
                  <img
                    src={image.src}
                    alt=""
                    width={image.width}
                    height={image.height}
                    loading={index < 12 ? "eager" : "lazy"}
                    decoding="async"
                  />
                </picture>
              </div>
            ) : (
              <ScrollCard
                key={image.src}
                image={image}
                index={index}
                count={images.length}
                progress={scrollYProgress}
              />
            )
          )}
        </div>
        <motion.h2
          className="text-scroll-name"
          style={reducedMotion ? undefined : { scale: nameScale, opacity: nameOpacity }}
        >
          {name}
        </motion.h2>
      </div>
    </section>
  );
}

export default TextScrollAnimation;

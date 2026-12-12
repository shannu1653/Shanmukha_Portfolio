"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { CSSProperties } from "react";
import * as THREE from "three";
import { useReducedMotion } from "motion/react";
import "@/CSS/HaloRingHero.css";

export interface HaloRingCard {
  src: string;
  alt?: string;
  title?: string;
  avifSrcSet?: string;
  webpSrcSet?: string;
}

export interface HaloRingLink {
  label: string;
  href: string;
}

export interface HaloHeadlinePart {
  text: string;
  underline?: boolean;
}

export interface HaloRingStat {
  value: number;
  suffix?: string;
  label: string;
}

export interface HaloRingHeroProps {
  cards: HaloRingCard[];
  onOpenImage?: (card: HaloRingCard) => void;
  height?: string;
  name?: string;
  nameSuffix?: string;
  loadingLabel?: string;
  sky?: string;
  links?: HaloRingLink[];
  headline?: HaloHeadlinePart[][];
  stats?: HaloRingStat[];
  className?: string;
}

interface RingCardState {
  mesh: THREE.Mesh;
  material: THREE.MeshBasicMaterial;
  target: THREE.Vector3;
  angle: number;
  order: number;
  phase: number;
  hover: number;
}

const CARD_WIDTH = 0.76;
const CARD_HEIGHT = 1.34;
const RING_RADIUS = 5.1;
const CARD_STAGGER = 0.045;
const CARD_ASSEMBLY_DURATION = 0.7;
const DIVE_DURATION = 2.1;
const STAR_LAYERS = 3;
const STARS_PER_LAYER = 140;

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));
const easeOutCubic = (value: number) => 1 - (1 - value) ** 3;
const easeInOutCubic = (value: number) =>
  value < 0.5 ? 4 * value ** 3 : 1 - (-2 * value + 2) ** 3 / 2;

function getTextureSource(card: HaloRingCard) {
  const sourceSet = card.avifSrcSet || card.webpSrcSet;
  const firstVariant = sourceSet?.split(",")[0]?.trim().split(/\s+/)[0];
  return firstVariant || card.src;
}

function cropTextureToPortrait(texture: THREE.Texture) {
  const image = texture.image as { width?: number; height?: number } | undefined;
  if (!image?.width || !image.height) return;

  const imageAspect = image.width / image.height;
  const cardAspect = CARD_WIDTH / CARD_HEIGHT;
  if (imageAspect > cardAspect) {
    texture.repeat.x = cardAspect / imageAspect;
    texture.offset.x = (1 - texture.repeat.x) / 2;
  } else {
    texture.repeat.y = imageAspect / cardAspect;
    texture.offset.y = (1 - texture.repeat.y) / 2;
  }
}

export function HaloRingHero({
  cards,
  onOpenImage,
  height = "100svh",
  name = "Shanmukh",
  nameSuffix = "",
  loadingLabel = "Loading gallery",
  sky,
  links = [],
  headline = [],
  stats = [],
  className = "",
}: HaloRingHeroProps) {
  const heroRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const onOpenImageRef = useRef(onOpenImage);
  onOpenImageRef.current = onOpenImage;
  const reducedMotion = useReducedMotion() === true;
  const [loadedCards, setLoadedCards] = useState(0);
  const [webglAvailable, setWebglAvailable] = useState(true);
  const headingId = useId();
  const loading = cards.length > 0 && loadedCards < cards.length && webglAvailable;
  const skyImage = sky
    ? `url("${sky}")`
    : "linear-gradient(145deg, #02040b 0%, #09152a 48%, #02040b 100%)";
  const heroStyle: CSSProperties & { "--halo-sky": string } = {
    height,
    "--halo-sky": skyImage,
  };

  useEffect(() => {
    const hero = heroRef.current;
    const mount = stageRef.current;
    if (!hero || !mount || cards.length === 0) return undefined;

    let renderer: THREE.WebGLRenderer;
    setLoadedCards(0);
    setWebglAvailable(true);
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "low-power",
      });
    } catch (error) {
      console.warn(
        "Halo Ring Hero is using its image fallback because WebGL is unavailable.",
        error
      );
      setWebglAvailable(false);
      return undefined;
    }

    let disposed = false;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.className = "halo-ring-canvas";
    renderer.domElement.setAttribute("aria-hidden", "true");
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x060913, 0.012);
    const camera = new THREE.PerspectiveCamera(54, 1, 0.1, 120);
    const cameraOutside = new THREE.Vector3(0, 3.4, RING_RADIUS * 2.35);
    const cameraInside = new THREE.Vector3(0, 1.3, -3.2);
    camera.position.copy(cameraOutside);
    camera.lookAt(0, 0, 0);

    const ringGroup = new THREE.Group();
    scene.add(ringGroup);
    const starLayers: {
      points: THREE.Points;
      geometry: THREE.BufferGeometry;
      material: THREE.PointsMaterial;
      parallax: number;
    }[] = [];
    for (let layerIndex = 0; layerIndex < STAR_LAYERS; layerIndex += 1) {
      const positions = new Float32Array(STARS_PER_LAYER * 3);
      const layerScale = 0.65 + layerIndex * 0.3;
      for (let index = 0; index < STARS_PER_LAYER; index += 1) {
        const offset = index * 3;
        const seed = index + 1 + layerIndex * STARS_PER_LAYER;
        positions[offset] = Math.sin(seed * 12.9898) * 28 * layerScale;
        positions[offset + 1] = Math.sin(seed * 78.233) * 20 * layerScale;
        positions[offset + 2] =
          Math.sin(seed * 39.425) * 28 * layerScale +
          (layerIndex - 1) * 16;
      }

      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute(
        "position",
        new THREE.Float32BufferAttribute(positions, 3)
      );
      const material = new THREE.PointsMaterial({
        color: 0xb9d9ff,
        size: 0.022 + layerIndex * 0.009,
        transparent: true,
        opacity: 0.22 + layerIndex * 0.14,
        depthWrite: false,
      });
      const points = new THREE.Points(geometry, material);
      points.renderOrder = -1;
      scene.add(points);
      starLayers.push({
        points,
        geometry,
        material,
        parallax: 0.35 + layerIndex * 0.35,
      });
    }

    const cardGeometry = new THREE.PlaneGeometry(CARD_WIDTH, CARD_HEIGHT);
    const textureLoader = new THREE.TextureLoader();
    const textures = new Set<THREE.Texture>();
    const cardStates: RingCardState[] = cards.map((card, index) => {
      const angle = (index / cards.length) * Math.PI * 2;
      const target = new THREE.Vector3(
        Math.sin(angle) * RING_RADIUS,
        Math.sin(angle * 2.7) * 0.16,
        Math.cos(angle) * RING_RADIUS
      );
      const material = new THREE.MeshBasicMaterial({
        color: 0x52647c,
        transparent: true,
        opacity: reducedMotion ? 1 : 0,
        side: THREE.DoubleSide,
        depthWrite: true,
      });
      const mesh = new THREE.Mesh(cardGeometry, material);
      mesh.frustumCulled = false;
      mesh.renderOrder = 1;
      mesh.userData.cardIndex = index;
      mesh.position.set(0, ((index % 3) - 1) * 0.08, 0);
      mesh.rotation.y = angle + Math.PI * 1.6;
      mesh.scale.setScalar(reducedMotion ? 1 : 0.16);
      ringGroup.add(mesh);

      textureLoader.load(
        getTextureSource(card),
        (texture) => {
          if (disposed) {
            texture.dispose();
            return;
          }
          texture.colorSpace = THREE.SRGBColorSpace;
          texture.anisotropy = Math.min(
            renderer.capabilities.getMaxAnisotropy(),
            4
          );
          cropTextureToPortrait(texture);
          material.map = texture;
          material.color.set(0xffffff);
          material.needsUpdate = true;
          textures.add(texture);
          setLoadedCards((count) => Math.min(count + 1, cards.length));
          if (reducedMotion) renderer.render(scene, camera);
        },
        undefined,
        (error) => {
          if (disposed) return;
          console.error(`Halo Ring Hero could not load image: ${card.src}`, error);
          setLoadedCards((count) => Math.min(count + 1, cards.length));
        }
      );

      return {
        mesh,
        material,
        target,
        angle,
        order: index,
        phase: index * 2.399963,
        hover: 0,
      };
    });

    const assemblyEnd =
      Math.max(0, cards.length - 1) * CARD_STAGGER + CARD_ASSEMBLY_DURATION;
    const diveStart = assemblyEnd + 0.14;
    const finalSceneTime = diveStart + DIVE_DURATION;
    const startPositions = cardStates.map((state, index) =>
      new THREE.Vector3(0, ((index % 3) - 1) * 0.08, 0)
    );
    const cardMeshes = cardStates.map((state) => state.mesh);
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2(2, 2);
    const raycastHits: THREE.Intersection[] = [];
    const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;
    let elapsed = 0;
    let lastFrameTime = 0;
    let frameId = 0;
    let isInViewport = typeof IntersectionObserver === "undefined";
    let pageVisible = !document.hidden;
    let isDragging = false;
    let pointerInside = false;
    let pointerDragged = false;
    let lastPointerX = 0;
    let pointerDownX = 0;
    let pointerDownY = 0;
    let pressedCardIndex = -1;
    let hoveredCardIndex = -1;
    let dragVelocity = 0;
    let spinAngle = 0;
    let ringTiltX = 0;
    let ringTiltY = 0;
    let scrollBoost = 0;
    let lastScrollY = window.scrollY;

    const updatePointer = (event: PointerEvent) => {
      const bounds = mount.getBoundingClientRect();
      if (bounds.width <= 0 || bounds.height <= 0) return;
      pointer.set(
        ((event.clientX - bounds.left) / bounds.width) * 2 - 1,
        -((event.clientY - bounds.top) / bounds.height) * 2 + 1
      );
      pointerInside = true;
    };

    const updateHoveredCard = () => {
      let nextHoveredCard = -1;
      if (pointerInside) {
        camera.updateMatrixWorld();
        ringGroup.updateMatrixWorld(true);
        raycaster.setFromCamera(pointer, camera);
        raycastHits.length = 0;
        raycaster.intersectObjects(cardMeshes, false, raycastHits);
        for (let hitIndex = 0; hitIndex < raycastHits.length; hitIndex += 1) {
          const hitCardIndex = raycastHits[hitIndex].object.userData.cardIndex;
          if (
            typeof hitCardIndex === "number" &&
            cardStates[hitCardIndex]?.material.opacity > 0.2
          ) {
            nextHoveredCard = hitCardIndex;
            break;
          }
        }
        raycastHits.length = 0;
      }

      hoveredCardIndex = nextHoveredCard;
      mount.classList.toggle(
        "is-card-hovered",
        hoveredCardIndex >= 0 && !isDragging
      );
    };

    const drawScene = (time: number, delta: number) => {
      if (!reducedMotion) {
        const damping = 1 - Math.exp(-delta * 5.5);
        const idleTiltX =
          isCoarsePointer && !pointerInside
            ? Math.sin(time * 0.32) * 0.035
            : pointerInside
              ? -pointer.y * (8 * Math.PI / 180)
              : 0;
        const idleTiltY =
          isCoarsePointer && !pointerInside
            ? Math.cos(time * 0.27) * 0.035
            : pointerInside
              ? pointer.x * (8 * Math.PI / 180)
              : 0;
        ringTiltX += (idleTiltX - ringTiltX) * damping;
        ringTiltY += (idleTiltY - ringTiltY) * damping;
        spinAngle += (0.16 + scrollBoost * 1.1) * delta + dragVelocity;
        dragVelocity *= Math.exp(-delta * 3.2);
        scrollBoost *= Math.exp(-delta * 1.8);
        ringGroup.rotation.set(ringTiltX, spinAngle + ringTiltY, 0);
      }

      const diveProgress = reducedMotion
        ? 1
        : easeInOutCubic(clamp01((time - diveStart) / DIVE_DURATION));
      camera.position.lerpVectors(cameraOutside, cameraInside, diveProgress);
      if (!reducedMotion) {
        camera.position.x += Math.sin(time * 0.37) * 0.045;
        camera.position.y += Math.cos(time * 0.31) * 0.04;
        camera.position.z += Math.sin(time * 0.23) * 0.05;
        const closeFactor = 1 - scrollBoost * 0.035;
        camera.position.multiplyScalar(closeFactor);
      }
      camera.lookAt(0, 0, 0);
      updateHoveredCard();

      for (let index = 0; index < cardStates.length; index += 1) {
        const state = cardStates[index];
        const progress = reducedMotion
          ? 1
          : clamp01(
              (time - state.order * CARD_STAGGER) / CARD_ASSEMBLY_DURATION
            );
        const easedProgress = easeOutCubic(progress);
        const float = reducedMotion
          ? 0
          : Math.sin(time * 0.95 + state.phase) * 0.035;
        const wobble = reducedMotion
          ? 0
          : Math.sin(time * 0.72 + state.phase) * 0.018;
        const hoverTarget = state.order === hoveredCardIndex ? 1 : 0;
        if (reducedMotion) {
          state.hover = hoverTarget;
        } else {
          state.hover +=
            (hoverTarget - state.hover) * (1 - Math.exp(-delta * 12));
        }
        const frontness =
          0.5 + 0.5 * Math.cos(state.angle + spinAngle + ringTiltY);
        const depthScale = 0.84 + frontness * 0.22;
        const hoverPull = state.hover * 0.42;
        const baseX =
          startPositions[index].x +
          (state.target.x - startPositions[index].x) * easedProgress;
        const baseY =
          startPositions[index].y +
          (state.target.y - startPositions[index].y) * easedProgress;
        const baseZ =
          startPositions[index].z +
          (state.target.z - startPositions[index].z) * easedProgress;
        state.mesh.position.set(
          baseX - Math.sin(state.angle) * hoverPull,
          baseY + float,
          baseZ - Math.cos(state.angle) * hoverPull
        );
        state.mesh.rotation.y =
          state.angle +
          Math.PI +
          (1 - easedProgress) * Math.PI * 1.6 +
          wobble * (1 - state.hover * 0.75);
        state.mesh.rotation.x =
          (1 - easedProgress) * 0.12 +
          (reducedMotion ? 0 : Math.sin(time * 0.81 + state.phase) * 0.018) *
            (1 - state.hover * 0.75);
        state.mesh.rotation.z = reducedMotion
          ? 0
          : Math.sin(time * 0.63 + state.phase) * 0.012;
        state.mesh.scale.setScalar(
          (0.16 + easedProgress * 0.84) *
            depthScale *
            (1 + state.hover * 0.15)
        );
        const otherCardDim =
          hoveredCardIndex >= 0 && state.order !== hoveredCardIndex ? 0.78 : 1;
        state.material.opacity =
          easedProgress * (0.55 + frontness * 0.45) * otherCardDim;
        state.material.color.setScalar(
          Math.min(1, 0.52 + frontness * 0.48 + state.hover * 0.12)
        );
      }

      for (let layerIndex = 0; layerIndex < starLayers.length; layerIndex += 1) {
        const layer = starLayers[layerIndex];
        if (!reducedMotion) {
          layer.points.rotation.y += delta * (0.0015 + layerIndex * 0.0007);
          layer.points.position.x = -ringTiltY * layer.parallax;
          layer.points.position.y = ringTiltX * layer.parallax;
        }
      }

      renderer.render(scene, camera);
    };

    const resize = () => {
      const width = Math.max(1, mount.clientWidth || window.innerWidth);
      const height = Math.max(1, mount.clientHeight || window.innerHeight);
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      if (reducedMotion) drawScene(finalSceneTime, 0);
      else renderer.render(scene, camera);
    };

    const renderFrame = (now: number) => {
      frameId = 0;
      const delta = lastFrameTime
        ? Math.min((now - lastFrameTime) / 1000, 0.05)
        : 0;
      lastFrameTime = now;
      elapsed += delta;
      drawScene(elapsed, delta);
      if (!reducedMotion && isInViewport && pageVisible) {
        frameId = window.requestAnimationFrame(renderFrame);
      }
    };

    const syncPlayback = () => {
      if (reducedMotion) {
        drawScene(finalSceneTime, 0);
      } else if (isInViewport && pageVisible && !frameId) {
        lastFrameTime = 0;
        frameId = window.requestAnimationFrame(renderFrame);
      } else if ((!isInViewport || !pageVisible) && frameId) {
        window.cancelAnimationFrame(frameId);
        frameId = 0;
        lastFrameTime = 0;
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (
        event.button !== 0 ||
        (event.target instanceof Element &&
          event.target.closest("a, button"))
      ) {
        return;
      }
      updatePointer(event);
      updateHoveredCard();
      isDragging = true;
      pointerDragged = false;
      pointerDownX = event.clientX;
      pointerDownY = event.clientY;
      lastPointerX = event.clientX;
      pressedCardIndex = hoveredCardIndex;
      mount.classList.add("is-dragging");
      mount.setPointerCapture(event.pointerId);
    };

    const handlePointerMove = (event: PointerEvent) => {
      updatePointer(event);
      if (!isDragging) {
        if (reducedMotion) drawScene(finalSceneTime, 0);
        return;
      }

      const deltaX = event.clientX - lastPointerX;
      lastPointerX = event.clientX;
      if (
        Math.abs(event.clientX - pointerDownX) > 5 ||
        Math.abs(event.clientY - pointerDownY) > 5
      ) {
        pointerDragged = true;
      }
      const rotationDelta = deltaX * 0.008;
      spinAngle += rotationDelta;
      ringGroup.rotation.y = spinAngle + ringTiltY;
      if (!reducedMotion) {
        dragVelocity = rotationDelta * 0.12;
      } else {
        drawScene(finalSceneTime, 0);
      }
    };

    const stopDragging = (event: PointerEvent, allowClick: boolean) => {
      if (!isDragging) return;
      updatePointer(event);
      updateHoveredCard();
      isDragging = false;
      mount.classList.remove("is-dragging");
      if (mount.hasPointerCapture(event.pointerId)) {
        mount.releasePointerCapture(event.pointerId);
      }
      if (
        allowClick &&
        !pointerDragged &&
        pressedCardIndex >= 0 &&
        cards[pressedCardIndex]
      ) {
        onOpenImageRef.current?.(cards[pressedCardIndex]);
      }
      pressedCardIndex = -1;
      if (event.pointerType === "touch") pointerInside = false;
      if (reducedMotion) drawScene(finalSceneTime, 0);
    };

    const handlePointerUp = (event: PointerEvent) => {
      stopDragging(event, true);
    };

    const handlePointerCancel = (event: PointerEvent) => {
      stopDragging(event, false);
    };

    const handlePointerLeave = () => {
      if (isDragging) return;
      pointerInside = false;
      hoveredCardIndex = -1;
      mount.classList.remove("is-card-hovered");
      if (reducedMotion) drawScene(finalSceneTime, 0);
    };

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const distance = Math.abs(currentScrollY - lastScrollY);
      scrollBoost = Math.min(1, scrollBoost + Math.min(distance / 90, 1) * 0.3);
      lastScrollY = currentScrollY;
    };

    const onVisibilityChange = () => {
      pageVisible = !document.hidden;
      syncPlayback();
    };

    const resizeObserver =
      typeof ResizeObserver !== "undefined" ? new ResizeObserver(resize) : null;
    resizeObserver?.observe(mount);
    if (!resizeObserver) window.addEventListener("resize", resize);

    const intersectionObserver =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            ([entry]) => {
              isInViewport = Boolean(entry?.isIntersecting);
              syncPlayback();
            },
            { threshold: 0.01 }
          )
        : null;
    intersectionObserver?.observe(hero);

    mount.addEventListener("pointerdown", handlePointerDown);
    mount.addEventListener("pointermove", handlePointerMove);
    mount.addEventListener("pointerup", handlePointerUp);
    mount.addEventListener("pointercancel", handlePointerCancel);
    mount.addEventListener("pointerleave", handlePointerLeave);
    window.addEventListener("scroll", handleScroll, { passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange);

    resize();
    if (reducedMotion) {
      drawScene(finalSceneTime, 0);
    } else {
      drawScene(0, 0);
      syncPlayback();
    }

    return () => {
      disposed = true;
      if (frameId) window.cancelAnimationFrame(frameId);
      resizeObserver?.disconnect();
      if (!resizeObserver) window.removeEventListener("resize", resize);
      intersectionObserver?.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      mount.removeEventListener("pointerdown", handlePointerDown);
      mount.removeEventListener("pointermove", handlePointerMove);
      mount.removeEventListener("pointerup", handlePointerUp);
      mount.removeEventListener("pointercancel", handlePointerCancel);
      mount.removeEventListener("pointerleave", handlePointerLeave);
      window.removeEventListener("scroll", handleScroll);
      mount.classList.remove("is-dragging");
      mount.classList.remove("is-card-hovered");
      for (const state of cardStates) state.material.dispose();
      for (const texture of textures) texture.dispose();
      cardGeometry.dispose();
      for (const layer of starLayers) {
        layer.geometry.dispose();
        layer.material.dispose();
      }
      renderer.dispose();
      renderer.forceContextLoss();
      renderer.domElement.remove();
    };
  }, [cards, reducedMotion]);

  if (cards.length === 0) return null;

  return (
    <section
      ref={heroRef}
      className={`halo-ring-hero${className ? ` ${className}` : ""}`}
      style={heroStyle}
      aria-labelledby={headingId}
    >
      <div ref={stageRef} className="halo-ring-stage" aria-hidden="true" />
      {webglAvailable === false && (
        <div className="halo-ring-fallback" aria-label="Gallery photo cards">
          {cards.map((card) => (
            <picture key={card.src}>
              {card.avifSrcSet && (
                <source type="image/avif" srcSet={card.avifSrcSet} />
              )}
              {card.webpSrcSet && (
                <source type="image/webp" srcSet={card.webpSrcSet} />
              )}
              <img src={card.src} alt={card.alt || ""} loading="lazy" />
            </picture>
          ))}
        </div>
      )}
      {webglAvailable && (
        <ul className="halo-ring-sr-images" aria-label="Gallery photos">
          {cards.map((card) => (
            <li key={card.src}>{card.alt || card.title || "Gallery photo"}</li>
          ))}
        </ul>
      )}

      {links.length > 0 && (
        <nav className="halo-ring-nav" aria-label="Hero">
          {links.map((link) => (
            <a key={`${link.href}-${link.label}`} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
      )}

      <div className="halo-ring-copy">
        <h2 id={headingId}>
          {name}
          {nameSuffix && <span className="halo-ring-suffix">{nameSuffix}</span>}
        </h2>
        {headline.length > 0 && (
          <div className="halo-ring-headline">
            {headline.map((line, lineIndex) => (
              <p key={`headline-${lineIndex}`}>
                {line.map((part, partIndex) => (
                  <span
                    className={part.underline ? "is-underlined" : undefined}
                    key={`part-${lineIndex}-${partIndex}`}
                  >
                    {part.text}
                  </span>
                ))}
              </p>
            ))}
          </div>
        )}
      </div>

      {stats.length > 0 && (
        <dl className="halo-ring-stats">
          {stats.map((stat) => (
            <div key={stat.label}>
              <dt>{stat.label}</dt>
              <dd>
                {stat.value}
                {stat.suffix || ""}
              </dd>
            </div>
          ))}
        </dl>
      )}

      {loading && (
        <div className="halo-ring-loading" role="status" aria-live="polite">
          {loadingLabel}
          <span>
            {loadedCards}/{cards.length}
          </span>
        </div>
      )}
    </section>
  );
}

export default HaloRingHero;

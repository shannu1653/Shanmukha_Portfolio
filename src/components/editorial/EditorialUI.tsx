import React, { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react'
import type { PointerEvent as ReactPointerEvent, ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, m, useInView, useMotionTemplate, useMotionValue, useReducedMotion, useSpring } from 'motion/react'
import { ArrowRightIcon, ArrowUpRightIcon, Github, Linkedin } from 'lucide-react'

export const EASE = [0.16, 1, 0.3, 1] as const

export const PASTEL_TONES = {
  sunrise: '#f8dccb',
  lamp: '#d3e3d2',
  path: '#e2daf0',
  days: '#d3e6f1',
  paper: '#efe9df',
  sheet: '#fbf9f5',
} as const

export type CardTone = keyof typeof PASTEL_TONES

export const PASTEL_SEQUENCE: CardTone[] = ['sunrise', 'lamp', 'path', 'days']

const MEDIA = {
  finePointer: '(hover: hover) and (pointer: fine)',
  coarsePointer: '(pointer: coarse)',
}

export function useMediaQuery(query: string) {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const list = window.matchMedia(query)
      list.addEventListener('change', onChange)
      return () => list.removeEventListener('change', onChange)
    },
    [query]
  )

  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false
  )
}

/* -------------------------- Magnetic Hover -------------------------- */

const MAGNETIC_SPRING = { stiffness: 260, damping: 20, mass: 0.4 }

export function Magnetic({ children, strength = 5 }: { children: ReactNode; strength?: number }) {
  const reduceMotion = useReducedMotion()
  const finePointer = useMediaQuery(MEDIA.finePointer)
  const enabled = finePointer && !reduceMotion

  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, MAGNETIC_SPRING)
  const sy = useSpring(y, MAGNETIC_SPRING)

  const handleMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!enabled) return
    const rect = event.currentTarget.getBoundingClientRect()
    const dx = ((event.clientX - rect.left) / rect.width - 0.5) * 2
    const dy = ((event.clientY - rect.top) / rect.height - 0.5) * 2
    x.set(dx * strength)
    y.set(dy * strength)
  }

  const handleLeave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <m.div
      style={enabled ? { x: sx, y: sy, display: 'inline-block' } : { display: 'inline-block' }}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
    >
      {children}
    </m.div>
  )
}

/* ----------------------------- InkButton ---------------------------- */

export interface InkButtonProps {
  label: string
  icon?: 'right' | 'up-right'
  to?: string
  href?: string
  external?: boolean
  download?: boolean | string
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
  size?: 'default' | 'sm'
  onClick?: () => void
  className?: string
  ariaLabel?: string
}

export function InkButton({
  label,
  icon = 'right',
  to,
  href,
  external,
  download,
  type = 'button',
  disabled = false,
  size = 'default',
  onClick,
  className = '',
  ariaLabel,
}: InkButtonProps) {
  const Arrow = icon === 'up-right' ? ArrowUpRightIcon : ArrowRightIcon
  const classes = [
    'ed-cta',
    size === 'sm' ? 'ed-cta--sm' : '',
    icon === 'up-right' ? 'ed-cta-diagonal' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  const content = (
    <>
      <span className='ed-cta-label'>{label}</span>
      <span aria-hidden className='ed-cta-mark'>
        <Arrow className='ed-cta-arrow ed-cta-arrow-out' strokeWidth={2} />
        <Arrow className='ed-cta-arrow ed-cta-arrow-in' strokeWidth={2} />
      </span>
    </>
  )

  const node = to ? (
    <Link to={to} className={classes} aria-label={ariaLabel} onClick={onClick}>
      {content}
    </Link>
  ) : href ? (
    <a
      href={href}
      className={classes}
      aria-label={ariaLabel}
      download={download}
      target={external || /^https?:\/\//i.test(href) ? '_blank' : undefined}
      rel={external || /^https?:\/\//i.test(href) ? 'noreferrer' : undefined}
      onClick={onClick}
    >
      {content}
    </a>
  ) : (
    <button type={type} className={classes} disabled={disabled} aria-label={ariaLabel} onClick={onClick}>
      {content}
    </button>
  )

  return <Magnetic strength={size === 'sm' ? 4 : 6}>{node}</Magnetic>
}

/* ---------------------------- PageHeader ---------------------------- */

function measureKerning(element: HTMLElement, text: string) {
  const context = document.createElement('canvas').getContext('2d')
  if (!context) return []
  const style = getComputedStyle(element)
  const shown = style.textTransform === 'uppercase' ? text.toUpperCase() : text
  context.font = `${style.fontWeight} 100px ${style.fontFamily}`
  const width = (value: string) => context.measureText(value).width
  return [...shown].map((letter, index) => {
    const next = shown[index + 1]
    return next ? (width(letter + next) - width(letter) - width(next)) / 100 : 0
  })
}

function MaskedRiseWord({
  text,
  delay = 0,
  className = '',
}: {
  text: string
  delay?: number
  className?: string
}) {
  const reduceMotion = useReducedMotion()
  const [kerning, setKerning] = useState<number[]>([])
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    let active = true
    document.fonts.ready.then(() => {
      if (active && ref.current) setKerning(measureKerning(ref.current, text))
    })
    return () => {
      active = false
    }
  }, [text])

  return (
    <span ref={ref} aria-hidden className={className} style={{ display: 'inline-block' }}>
      {[...text].map((letter, index) => (
        <span
          key={`${letter}-${index}`}
          className='ed-letter-mask'
          style={kerning[index] ? { marginRight: `${kerning[index]}em` } : undefined}
        >
          <m.span
            style={{ display: 'inline-block' }}
            initial={reduceMotion ? false : { transform: 'translateY(105%)' }}
            animate={{ transform: 'translateY(0%)' }}
            transition={reduceMotion ? { duration: 0 } : { delay: delay + index * 0.035, duration: 0.85, ease: EASE }}
          >
            {letter === ' ' ? '\u00A0' : letter}
          </m.span>
        </span>
      ))}
    </span>
  )
}

export interface PageHeaderProps {
  role: string
  firstWord: string
  restTitle?: string
  description: string
}

export function PageHeader({ role, firstWord, restTitle, description }: PageHeaderProps) {
  const reduceMotion = useReducedMotion()
  const fullTitle = restTitle ? `${firstWord} ${restTitle}` : firstWord

  return (
    <header className='ed-page-header'>
      <m.p
        className='ed-eyebrow'
        initial={reduceMotion ? false : { opacity: 0, transform: 'translateY(8px)' }}
        animate={{ opacity: 1, transform: 'translateY(0px)' }}
        transition={reduceMotion ? { duration: 0 } : { duration: 0.65, ease: EASE }}
      >
        {role}
      </m.p>

      <h1 className='ed-page-title'>
        <span className='sr-only'>{fullTitle}</span>
        <MaskedRiseWord text={firstWord} delay={0.04} className='text-[var(--ea-accent)]' />
        {restTitle && (
          <>
            {' '}
            <MaskedRiseWord text={restTitle} delay={0.18} className='text-[var(--ea-ink)]' />
          </>
        )}
      </h1>

      <m.hr
        className='ed-rule'
        style={{ transformOrigin: 'left center' }}
        initial={reduceMotion ? false : { transform: 'scaleX(0)' }}
        animate={{ transform: 'scaleX(1)' }}
        transition={reduceMotion ? { duration: 0 } : { delay: 0.28, duration: 0.75, ease: EASE }}
      />

      <m.p
        className='ed-page-intro'
        initial={reduceMotion ? false : { opacity: 0, transform: 'translateY(10px)' }}
        animate={{ opacity: 1, transform: 'translateY(0px)' }}
        transition={reduceMotion ? { duration: 0 } : { delay: 0.34, duration: 0.75, ease: EASE }}
      >
        {description}
      </m.p>
    </header>
  )
}

/* ----------------------------- TiltCard ----------------------------- */

const TILT_SPRING = { stiffness: 180, damping: 20, mass: 0.6 }

export interface CardProps {
  children: ReactNode
  tone?: CardTone
  tilt?: boolean
  lift?: boolean
  interactive?: boolean
  index?: number
  className?: string
  style?: React.CSSProperties
  onClick?: () => void
  cursorLabel?: string
}

export function TiltCard({
  children,
  tone = 'sheet',
  tilt = true,
  lift = false,
  interactive = false,
  index = 0,
  className = '',
  style,
  onClick,
  cursorLabel = 'view',
}: CardProps) {
  const reduceMotion = useReducedMotion()
  const finePointer = useMediaQuery(MEDIA.finePointer)
  const coarsePointer = useMediaQuery(MEDIA.coarsePointer)
  const desktopTilt = tilt && finePointer && !coarsePointer && !reduceMotion
  const touchTilt = tilt && (!finePointer || coarsePointer) && !reduceMotion
  const tiltEnabled = desktopTilt || touchTilt
  const cardRef = useRef<HTMLDivElement>(null)
  const inView = useInView(cardRef, { once: true, amount: 0.08 })
  const [fallbackShown, setFallbackShown] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [pressed, setPressed] = useState(false)

  useEffect(() => {
    const timer = window.setTimeout(() => setFallbackShown(true), 900)
    return () => window.clearTimeout(timer)
  }, [])

  const visible = Boolean(reduceMotion || inView || fallbackShown)

  const rx = useMotionValue(0)
  const ry = useMotionValue(0)
  const sx = useMotionValue(50)
  const sy = useMotionValue(50)
  const rotateX = useSpring(rx, TILT_SPRING)
  const rotateY = useSpring(ry, TILT_SPRING)
  const shineX = useSpring(sx, TILT_SPRING)
  const shineY = useSpring(sy, TILT_SPRING)
  const shineBg = useMotionTemplate`radial-gradient(320px circle at ${shineX}% ${shineY}%, rgba(255, 255, 255, 0.42), transparent 68%)`

  const applyTiltPoint = (clientX: number, clientY: number, el: HTMLDivElement, maxDeg: number) => {
    const rect = el.getBoundingClientRect()
    if (!rect.width || !rect.height) return
    const nx = (clientX - rect.left) / rect.width
    const ny = (clientY - rect.top) / rect.height
    ry.set((nx * 2 - 1) * maxDeg)
    rx.set(-(ny * 2 - 1) * maxDeg)
    sx.set(nx * 100)
    sy.set(ny * 100)
  }

  const handleMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!desktopTilt) return
    applyTiltPoint(event.clientX, event.clientY, event.currentTarget, 5.5)
  }

  const handleEnter = () => {
    if (desktopTilt) setHovered(true)
  }

  const handleDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!touchTilt) return
    setPressed(true)
    applyTiltPoint(event.clientX, event.clientY, event.currentTarget, 7.5)
  }

  const handleRelease = () => {
    setHovered(false)
    setPressed(false)
    rx.set(0)
    ry.set(0)
    sx.set(50)
    sy.set(50)
  }

  return (
    <m.div
      ref={cardRef}
      data-cursor={cursorLabel}
      className={`ed-card ${className}`.trim()}
      style={{
        position: 'relative',
        backgroundColor: PASTEL_TONES[tone],
        transformStyle: tiltEnabled ? 'preserve-3d' : undefined,
        ...(tiltEnabled ? { rotateX, rotateY, transformPerspective: 950 } : {}),
        ...style,
      }}
      initial={
        reduceMotion
          ? false
          : {
              opacity: 0,
              y: 26,
              rotateX: finePointer && !coarsePointer ? 8 : 15,
              transformPerspective: 950,
            }
      }
      animate={visible ? { opacity: 1, y: 0, rotateX: 0, scale: pressed ? 0.985 : 1 } : undefined}
      whileHover={lift && desktopTilt ? { y: -5 } : undefined}
      whileTap={!finePointer && !reduceMotion && (interactive || onClick) ? { scale: 0.98 } : undefined}
      transition={reduceMotion ? { duration: 0 } : { delay: Math.min(index, 5) * 0.06, duration: 0.7, ease: EASE }}
      onPointerMove={desktopTilt ? handleMove : undefined}
      onPointerEnter={desktopTilt ? handleEnter : undefined}
      onPointerDown={touchTilt ? handleDown : undefined}
      onPointerUp={handleRelease}
      onPointerCancel={handleRelease}
      onPointerLeave={handleRelease}
      onClick={onClick}
    >
      {desktopTilt && (
        <m.span
          aria-hidden
          className='ed-card-shine'
          style={{ background: shineBg }}
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.25, ease: EASE }}
        />
      )}
      <div className='ed-card-depth'>{children}</div>
    </m.div>
  )
}

export const Card = TiltCard

/* -------------------------------- Tag ------------------------------- */

export function Tag({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <span className={`ed-tag ${className}`.trim()}>{children}</span>
}

/* ------------------------------ Footer ------------------------------ */

export function Footer() {
  return (
    <footer className='ed-footer'>
      <div className='ed-wrap ed-footer-inner'>
        <span className='ed-footer-meta'>
          © {new Date().getFullYear()} Penta Shanmukha · Vizianagaram, India
        </span>

        <div className='ed-footer-links'>
          <Link to='/projects' className='ed-footer-link'>
            Projects
          </Link>
          <Link to='/about' className='ed-footer-link'>
            About
          </Link>
          <Link to='/resume' className='ed-footer-link'>
            Resume
          </Link>
          <Link to='/contact' className='ed-footer-link'>
            Contact
          </Link>
          <a
            href='https://github.com/shannu1653'
            target='_blank'
            rel='noreferrer'
            aria-label='GitHub'
            className='ed-footer-link'
          >
            <Github size={16} />
            <span>GitHub</span>
          </a>
          <a
            href='https://www.linkedin.com/in/shanmukhapenta/'
            target='_blank'
            rel='noreferrer'
            aria-label='LinkedIn'
            className='ed-footer-link'
          >
            <Linkedin size={16} />
            <span>LinkedIn</span>
          </a>
        </div>
      </div>
    </footer>
  )
}

/* --------------------------- CustomCursor --------------------------- */

type CursorMode = 'dot' | 'link' | 'read'

const TRAIL_SPRING = { stiffness: 420, damping: 34, mass: 0.5 }

function cursorModeFor(target: EventTarget | null): CursorMode {
  if (!(target instanceof Element)) return 'dot'
  if (target.closest('a, button, [role="button"]')) {
    if (target.closest('.ea-book-frame, [data-cursor="view"]')) return 'read'
    return 'link'
  }
  if (target.closest('.ea-book-frame, .ed-card, [data-cursor="view"]')) return 'read'
  return 'dot'
}

export function CustomCursor() {
  const reduceMotion = useReducedMotion()
  const finePointer = useMediaQuery(MEDIA.finePointer)
  const coarsePointer = useMediaQuery(MEDIA.coarsePointer)
  const active = finePointer && !coarsePointer && !reduceMotion

  const [mode, setMode] = useState<CursorMode>('dot')
  const modeRef = useRef<CursorMode>('dot')

  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const visible = useMotionValue(0)
  const trailX = useSpring(x, TRAIL_SPRING)
  const trailY = useSpring(y, TRAIL_SPRING)

  useEffect(() => {
    const root = document.documentElement
    if (!active) {
      root.classList.remove('ed-has-cursor')
      return
    }
    root.classList.add('ed-has-cursor')

    const onMove = (event: PointerEvent) => {
      x.set(event.clientX)
      y.set(event.clientY)
      visible.set(1)
      const next = cursorModeFor(event.target)
      if (next !== modeRef.current) {
        modeRef.current = next
        setMode(next)
      }
    }

    const onLeave = () => visible.set(0)

    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerleave', onLeave)

    return () => {
      root.classList.remove('ed-has-cursor')
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerleave', onLeave)
    }
  }, [active, x, y, visible])

  if (!active) return null

  return (
    <div aria-hidden style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 9999 }}>
      <m.div style={{ position: 'absolute', top: 0, left: 0, x: trailX, y: trailY, opacity: visible }}>
        <m.div
          style={{
            position: 'absolute',
            width: 44,
            height: 44,
            left: -22,
            top: -22,
            borderRadius: '50%',
            border: '1.5px solid var(--ea-accent)',
          }}
          initial={{ transform: 'scale(0.2)', opacity: 0 }}
          animate={mode === 'link' ? { transform: 'scale(1)', opacity: 1 } : { transform: 'scale(0.2)', opacity: 0 }}
          transition={{ duration: 0.3, ease: EASE }}
        />
        <m.div
          style={{
            position: 'absolute',
            width: 72,
            height: 72,
            left: -36,
            top: -36,
            borderRadius: '50%',
            background: 'var(--ea-accent)',
            color: 'var(--ea-page)',
            display: 'grid',
            placeItems: 'center',
            fontSize: 11,
            fontWeight: 500,
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
          }}
          initial={{ transform: 'scale(0)', opacity: 0 }}
          animate={mode === 'read' ? { transform: 'scale(1)', opacity: 1 } : { transform: 'scale(0)', opacity: 0 }}
          transition={{ duration: 0.35, ease: EASE }}
        >
          View
        </m.div>
      </m.div>

      <m.div style={{ position: 'absolute', top: 0, left: 0, x, y, opacity: visible }}>
        <m.div
          style={{
            position: 'absolute',
            width: 10,
            height: 10,
            left: -5,
            top: -5,
            borderRadius: '50%',
            background: 'var(--ea-accent)',
            boxShadow: '0 0 0 2px var(--ea-page)',
          }}
          animate={{ transform: mode === 'dot' ? 'scale(1)' : mode === 'link' ? 'scale(0.5)' : 'scale(0)' }}
          transition={{ duration: 0.25, ease: EASE }}
        />
      </m.div>
    </div>
  )
}

/* -------------------------- PageTransition -------------------------- */

export function PageTransition({ routeKey }: { routeKey: string }) {
  const reduceMotion = useReducedMotion()
  const firstRenderRef = useRef(true)
  const [wiping, setWiping] = useState(false)

  useEffect(() => {
    if (firstRenderRef.current) {
      firstRenderRef.current = false
      return
    }
    if (reduceMotion) return
    setWiping(true)
    const timer = window.setTimeout(() => setWiping(false), 420)
    return () => window.clearTimeout(timer)
  }, [routeKey, reduceMotion])

  if (reduceMotion) return null

  return (
    <AnimatePresence>
      {wiping && (
        <m.div
          key={`wipe-${routeKey}`}
          aria-hidden
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 95,
            background: 'var(--ea-ink)',
            pointerEvents: 'none',
            transformOrigin: 'top center',
          }}
          initial={{ transform: 'scaleY(1)', opacity: 1 }}
          animate={{ transform: 'scaleY(0)', opacity: 0.95 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: EASE }}
        />
      )}
    </AnimatePresence>
  )
}

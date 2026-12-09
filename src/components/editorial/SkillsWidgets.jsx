import React, { useEffect, useRef, useState } from 'react'
import { m, useAnimationFrame, useMotionTemplate, useMotionValue, useReducedMotion } from 'motion/react'
import { EASE, PASTEL_SEQUENCE, PASTEL_TONES, useMediaQuery } from '@/components/editorial/EditorialUI'

export const SKILLS = [
  { name: 'Python', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
  { name: 'Django', logo: 'https://static.cdnlogo.com/logos/d/3/django.svg' },
  { name: 'Django REST Framework', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/djangorest/djangorest-original.svg' },
  { name: 'HTML5', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg' },
  { name: 'CSS3', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg' },
  { name: 'JavaScript', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
  { name: 'React.js', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
  { name: 'Bootstrap', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg' },
  { name: 'Framer Motion', logo: 'https://cdn.worldvectorlogo.com/logos/framer-motion.svg' },
  { name: 'Render', logo: 'https://avatars.githubusercontent.com/u/36424661?s=200&v=4' },
  { name: 'MySQL', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg' },
  { name: 'SQLite', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sqlite/sqlite-original.svg' },
  { name: 'Supabase', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/supabase/supabase-original.svg' },
  { name: 'JWT Authentication', logo: 'https://cdn.worldvectorlogo.com/logos/jwt-3.svg' },
  { name: 'Git', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg' },
  { name: 'GitHub', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg' },
  { name: 'Power BI', icon: 'powerbi' },
]

function PowerBiIcon({ className }) {
  return (
    <svg viewBox='0 0 24 24' fill='none' aria-hidden='true' className={className}>
      <rect x='3' y='13' width='4.2' height='8' rx='1' fill='#D49C0A' />
      <rect x='9.9' y='8.5' width='4.2' height='12.5' rx='1' fill='#E8B30D' />
      <rect x='16.8' y='3' width='4.2' height='18' rx='1' fill='#F2C811' />
    </svg>
  )
}

export function SkillBubblesSection() {
  const stageRef = useRef(null)
  const reduceMotion = useReducedMotion()
  const isSmallViewport = useMediaQuery('(max-width: 1023px)')
  const isPhone = useMediaQuery('(max-width: 639px)')
  const [selectedSkill, setSelectedSkill] = useState(null)

  useEffect(() => {
    const stage = stageRef.current
    if (!stage) return

    const animations = []

    const layoutBubbles = () => {
      animations.forEach((anim) => anim.cancel())
      animations.length = 0

      const circles = Array.from(stage.querySelectorAll('.skill-circle'))
      const rect = stage.getBoundingClientRect()
      if (!rect.width || !rect.height) return

      const placed = []
      const defaultSize = isPhone ? 60 : isSmallViewport ? 78 : 106
      const gap = isPhone ? 10 : isSmallViewport ? 18 : 34

      const isOverlapping = (x, y, size) =>
        placed.some((p) => {
          const dx = p.x - x
          const dy = p.y - y
          return Math.sqrt(dx * dx + dy * dy) < p.size / 2 + size / 2 + gap
        })

      circles.forEach((circle) => {
        const size = circle.offsetWidth || defaultSize
        const safeMargin = Math.ceil(size * 0.08 + 8)
        const minX = safeMargin
        const minY = safeMargin
        const maxX = Math.max(minX, rect.width - size - safeMargin)
        const maxY = Math.max(minY, rect.height - size - safeMargin)
        let x = minX
        let y = minY
        let tries = 0

        do {
          x = minX + Math.random() * Math.max(0, maxX - minX)
          y = minY + Math.random() * Math.max(0, maxY - minY)
          tries++
        } while (isOverlapping(x, y, size) && tries < 160)

        x = Math.max(minX, Math.min(maxX, x))
        y = Math.max(minY, Math.min(maxY, y))
        placed.push({ x, y, size })
        circle.style.left = `${x}px`
        circle.style.top = `${y}px`

        if (reduceMotion) return

        const maxShift = isPhone ? 12 : isSmallViewport ? 22 : 50
        const rawDx = (Math.random() - 0.5) * maxShift * 2
        const rawDy = (Math.random() - 0.5) * maxShift * 2
        const dx = Math.max(minX - x, Math.min(maxX - x, Math.max(-maxShift, Math.min(maxShift, rawDx))))
        const dy = Math.max(minY - y, Math.min(maxY - y, Math.max(-maxShift, Math.min(maxShift, rawDy))))

        const anim = circle.animate(
          [{ transform: 'translate3d(0, 0, 0)' }, { transform: `translate3d(${dx}px, ${dy}px, 0)` }],
          {
            duration: 5000 + Math.random() * 2000,
            direction: 'alternate',
            iterations: Infinity,
            easing: 'ease-in-out',
          }
        )
        animations.push(anim)
      })
    }

    layoutBubbles()
    const resizeObserver =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(() => layoutBubbles()) : null
    resizeObserver?.observe(stage)
    window.addEventListener('resize', layoutBubbles)

    return () => {
      resizeObserver?.disconnect()
      window.removeEventListener('resize', layoutBubbles)
      animations.forEach((anim) => anim.cancel())
    }
  }, [isPhone, isSmallViewport, reduceMotion])

  return (
    <div className='ed-skills-bubbles-section'>
      <m.div
        ref={stageRef}
        className='ed-skills-bubbles-stage'
        initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={reduceMotion ? { duration: 0 } : { duration: 0.9, ease: EASE }}
      >
        {SKILLS.map((s, i) => {
          const tone = PASTEL_SEQUENCE[i % PASTEL_SEQUENCE.length]
          const isSelected = selectedSkill === s.name
          return (
            <m.button
              type='button'
              key={s.name}
              className={`skill-circle ed-skill-bubble ${isSelected ? 'is-selected' : ''}`}
              aria-pressed={isSelected}
              onClick={() => setSelectedSkill((prev) => (prev === s.name ? null : s.name))}
              initial={reduceMotion ? false : { opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: isSelected ? (isSmallViewport ? 1.08 : 1.12) : 1 }}
              transition={reduceMotion ? { duration: 0 } : { delay: i * 0.04, duration: 0.45, ease: EASE }}
              whileHover={!isSmallViewport && !reduceMotion ? { scale: 1.22 } : undefined}
              style={{
                backgroundColor: PASTEL_TONES[tone],
              }}
            >
              {s.icon === 'powerbi' ? (
                <PowerBiIcon className='ed-skill-bubble-logo' />
              ) : (
                <img src={s.logo} alt={s.name} className='ed-skill-bubble-logo' />
              )}
              <span className='ed-skill-bubble-label'>{s.name}</span>
            </m.button>
          )
        })}
      </m.div>
    </div>
  )
}

function MarqueeRow({ items, direction = 1, paused }) {
  const reduceMotion = useReducedMotion()
  const x = useMotionValue(direction === 1 ? 0 : -50)
  const transform = useMotionTemplate`translateX(${x}%)`

  useAnimationFrame((_, delta) => {
    if (reduceMotion || paused) return
    const step = (delta / 1000) * 2.1 * direction
    let next = x.get() - step
    if (direction === 1 && next <= -50) next += 50
    if (direction === -1 && next >= 0) next -= 50
    x.set(next)
  })

  if (reduceMotion) {
    return (
      <div className='ed-wrap'>
        <div className='ed-skills-static-band'>
          {items.map((item) => (
            <span key={item} className='ed-skills-band-unit'>
              <span className='ed-skills-band-word'>{item}</span>
              <span aria-hidden className='ed-skills-band-dot' />
            </span>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className='ed-skills-marquee'>
      <m.div className='ed-skills-track' style={{ transform }}>
        {[0, 1].map((copy) => (
          <div key={copy} aria-hidden={copy === 1} className='ed-skills-group-run'>
            {items.map((item) => (
              <span key={`${copy}-${item}`} className='ed-skills-band-unit'>
                <span className='ed-skills-band-word'>{item}</span>
                <span aria-hidden className='ed-skills-band-dot' />
              </span>
            ))}
          </div>
        ))}
      </m.div>
    </div>
  )
}

export function DarkMarqueeBand({ rowOne, rowTwo, ariaLabel = 'Marquee' }) {
  const [paused, setPaused] = useState(false)

  return (
    <div
      aria-label={ariaLabel}
      className='ed-skills-band'
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
    >
      <div className='ed-skills-band-rows'>
        <MarqueeRow items={rowOne} direction={1} paused={paused} />
        <MarqueeRow items={rowTwo} direction={-1} paused={paused} />
      </div>
    </div>
  )
}

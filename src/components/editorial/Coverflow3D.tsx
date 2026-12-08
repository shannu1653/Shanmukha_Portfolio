import React, { useEffect, useRef, useState } from 'react'
import { m, useReducedMotion } from 'motion/react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { EASE, PASTEL_SEQUENCE, PASTEL_TONES } from '@/components/editorial/EditorialUI'

interface Coverflow3DProps<T> {
  items: T[]
  getKey: (item: T, index: number) => string | number
  renderSlide: (item: T, index: number, isActive: boolean) => React.ReactNode
  onActivateCenter?: (item: T, index: number) => void
  ariaLabel?: string
}

export default function Coverflow3D<T>({
  items,
  getKey,
  renderSlide,
  onActivateCenter,
  ariaLabel = '3D carousel',
}: Coverflow3DProps<T>) {
  const [activeIdx, setActiveIdx] = useState(0)
  const reduceMotion = useReducedMotion()
  const touchStartRef = useRef<{ x: number; y: number } | null>(null)
  const didSwipeRef = useRef(false)

  useEffect(() => {
    setActiveIdx(0)
  }, [items])

  const safeActive = items.length ? Math.min(activeIdx, items.length - 1) : 0

  const goPrev = () => {
    if (!items.length) return
    setActiveIdx((prev) => (prev - 1 + items.length) % items.length)
  }

  const goNext = () => {
    if (!items.length) return
    setActiveIdx((prev) => (prev + 1) % items.length)
  }

  const handleTouchStart = (e: React.TouchEvent) => {
    const touch = e.touches[0]
    if (!touch) return
    didSwipeRef.current = false
    touchStartRef.current = { x: touch.clientX, y: touch.clientY }
  }

  const handleTouchEnd = (e: React.TouchEvent) => {
    const start = touchStartRef.current
    const touch = e.changedTouches[0]
    touchStartRef.current = null
    if (!start || !touch) return
    const dx = touch.clientX - start.x
    const dy = touch.clientY - start.y
    if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy) * 1.25) {
      didSwipeRef.current = true
      if (dx < 0) goNext()
      else goPrev()
    }
  }

  return (
    <div className='ed-coverflow-root' role='region' aria-roledescription='carousel' aria-label={ariaLabel}>
      <div
        className='ed-coverflow-stage'
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {items.map((item, idx) => {
          let offset = idx - safeActive
          if (items.length > 2) {
            if (offset > items.length / 2) offset -= items.length
            if (offset < -items.length / 2) offset += items.length
          }
          const absOffset = Math.abs(offset)
          const visible = absOffset <= 1
          const isCenter = offset === 0
          const tone = PASTEL_SEQUENCE[idx % PASTEL_SEQUENCE.length]
          const bg = PASTEL_TONES[tone]

          const transformValue = reduceMotion
            ? `translate3d(${offset * 100}%, 0, 0)`
            : `translate3d(${offset * 66}%, 0, ${isCenter ? 0 : -110}px) rotateY(${offset * -28}deg) scale(${
                isCenter ? 1 : 0.84
              })`

          return (
            <m.div
              key={getKey(item, idx)}
              className={`ed-coverflow-slide${isCenter ? ' is-center' : ''}`}
              aria-hidden={!isCenter}
              style={{
                backgroundColor: bg,
                zIndex: isCenter ? 5 : 3 - absOffset,
                pointerEvents: visible ? 'auto' : 'none',
              }}
              initial={false}
              animate={{
                transform: transformValue,
                opacity: !visible ? 0 : isCenter ? 1 : 0.72,
              }}
              whileTap={isCenter && !reduceMotion ? { scale: 0.985 } : undefined}
              transition={reduceMotion ? { duration: 0.15 } : { duration: 0.45, ease: EASE }}
              onClick={() => {
                if (didSwipeRef.current) {
                  didSwipeRef.current = false
                  return
                }
                if (isCenter) {
                  onActivateCenter?.(item, idx)
                } else {
                  setActiveIdx(idx)
                }
              }}
            >
              {renderSlide(item, idx, isCenter)}
            </m.div>
          )
        })}
      </div>

      <div className='ed-coverflow-controls'>
        <button
          type='button'
          className='ed-coverflow-arrow'
          onClick={goPrev}
          aria-label='Previous item'
        >
          <ChevronLeft size={20} />
        </button>

        <div className='ed-coverflow-status'>
          <span className='ed-coverflow-counter'>
            {String(safeActive + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
          </span>
          <span className='ed-coverflow-hint'>Swipe card or use arrows</span>
        </div>

        <button
          type='button'
          className='ed-coverflow-arrow'
          onClick={goNext}
          aria-label='Next item'
        >
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  )
}

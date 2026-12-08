import React, { useEffect, useRef, useState } from 'react'
import { m, useInView, useReducedMotion } from 'motion/react'
import { Code2, Database, Layers, Layout, Server, Users } from 'lucide-react'
import { Card, EASE, InkButton, PageHeader } from '@/components/editorial/EditorialUI'
import { DarkMarqueeBand, SkillBubblesSection } from '@/components/editorial/SkillsWidgets'

const MARQUEE_ROW_ONE = [
  'Python',
  'Django',
  'Django REST Framework',
  'React.js',
  'JavaScript',
  'HTML5',
  'CSS3',
  'Bootstrap',
  'Framer Motion',
]

const MARQUEE_ROW_TWO = [
  'MySQL',
  'SQLite',
  'Supabase',
  'JWT Authentication',
  'REST APIs',
  'Git',
  'GitHub',
  'Render',
  'Power BI',
]

const SKILL_GROUPS = [
  {
    title: 'Frontend Technologies',
    tone: 'sunrise',
    Icon: Layout,
    items: ['React.js', 'HTML5', 'CSS3', 'Bootstrap', 'Framer Motion'],
  },
  {
    title: 'Backend Technologies',
    tone: 'lamp',
    Icon: Server,
    items: ['Django', 'Django REST Framework', 'JWT Authentication', 'REST APIs'],
  },
  {
    title: 'Databases & DevOps',
    tone: 'path',
    Icon: Database,
    items: ['MySQL (Aiven)', 'SQLite', 'Supabase', 'Git', 'GitHub', 'Render'],
  },
  {
    title: 'Programming Languages',
    tone: 'days',
    Icon: Code2,
    items: ['Python', 'JavaScript (ES6+)'],
  },
  {
    title: 'Core Technical Skills',
    tone: 'sunrise',
    Icon: Layers,
    items: [
      'Full Stack Web Development',
      'API Development',
      'Authentication & Authorization',
      'Admin Dashboard Development',
      'Cloud Deployment',
    ],
  },
  {
    title: 'Professional Skills',
    tone: 'lamp',
    Icon: Users,
    items: [
      'Problem Solving',
      'Team Collaboration',
      'Clean Code Practices',
      'Time Management',
      'Continuous Learning',
      'Leadership Quality',
    ],
  },
]

function SkillGroupCard({ group, idx }) {
  const reduceMotion = useReducedMotion()
  const listRef = useRef(null)
  const inView = useInView(listRef, { once: true, amount: 0.1 })
  const [fallbackShown, setFallbackShown] = useState(false)

  useEffect(() => {
    const timer = window.setTimeout(() => setFallbackShown(true), 1000)
    return () => window.clearTimeout(timer)
  }, [])

  const pillsVisible = Boolean(reduceMotion || inView || fallbackShown)
  const GroupIcon = group.Icon

  return (
    <Card tone={group.tone} tilt lift index={idx} className='ed-skill-card'>
      <div className='ed-skill-card-top'>
        <span className='ed-skill-card-num'>{String(idx + 1).padStart(2, '0')}</span>
        <span aria-hidden className='ed-skill-card-icon'>
          <GroupIcon size={20} strokeWidth={1.8} />
        </span>
      </div>

      <h2 className='ed-skill-card-title'>{group.title}</h2>

      <ul ref={listRef} className='ed-skill-pills'>
        {group.items.map((item, itemIdx) => (
          <m.li
            key={item}
            className='ed-skill-pill'
            initial={reduceMotion ? false : { opacity: 0, scale: 0.92, y: 10 }}
            animate={pillsVisible ? { opacity: 1, scale: 1, y: 0 } : undefined}
            transition={
              reduceMotion
                ? { duration: 0 }
                : { delay: Math.min(idx, 3) * 0.05 + itemIdx * 0.04, duration: 0.45, ease: EASE }
            }
          >
            <span aria-hidden className='ed-skill-pill-dot' />
            <span>{item}</span>
          </m.li>
        ))}
      </ul>
    </Card>
  )
}

export default function SkillNetwork() {
  return (
    <section className='ed-page' id='skills'>
      <div className='ed-wrap'>
        <PageHeader
          role='Capabilities'
          firstWord='My'
          restTitle='Skills'
          description='Technical expertise blended with clean engineering — explore the languages, frameworks, and tools I work with.'
        />

        <SkillBubblesSection />
      </div>

      <DarkMarqueeBand
        rowOne={MARQUEE_ROW_ONE}
        rowTwo={MARQUEE_ROW_TWO}
        ariaLabel='Technologies marquee'
      />

      <div className='ed-wrap'>
        <div className='ed-skills-grid'>
          {SKILL_GROUPS.map((group, idx) => (
            <SkillGroupCard key={group.title} group={group} idx={idx} />
          ))}
        </div>

        <div className='ed-skills-cta'>
          <h2 className='ed-skills-cta-heading'>See these skills in action</h2>
          <InkButton label='Projects' to='/projects' icon='up-right' />
        </div>
      </div>
    </section>
  )
}

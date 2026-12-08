import React, { useRef } from 'react'
import { m, useReducedMotion, useScroll, useSpring } from 'motion/react'
import { Award, BookOpen, Code2, Database, GraduationCap, Layers, Server } from 'lucide-react'
import { Card, EASE, InkButton, PageHeader, PASTEL_SEQUENCE } from '@/components/editorial/EditorialUI'
import { DarkMarqueeBand, SkillBubblesSection } from '@/components/editorial/SkillsWidgets'

const ROLES_ROW_ONE = [
  'Full Stack Developer',
  'Python Developer',
  'Django Enthusiast',
  'AI Enthusiast',
]

const ROLES_ROW_TWO = [
  'RESTful APIs',
  'SQL Databases',
  'React Frontend',
  'Computer Vision',
]

const EDUCATION = [
  {
    period: '2023 – 2025',
    title: 'M.C.A (Master of Computer Applications)',
    institute: 'University Arts and Science College (Kakatiya University) — Hanumakonda, Telangana',
    detail: 'Kakatiya University | GPA: 7.56',
    Icon: GraduationCap,
  },
  {
    period: 'Completed in 2023',
    title: 'Undergraduate Degree (UG): Bachelor of Science (MSCS) (Mathematics, Statistics, Computer Science)',
    institute: "Maharajah's (Autonomous) College — Vizianagaram, Andhra Pradesh",
    detail: 'Andhra University | Percentage: 85%',
    Icon: Award,
  },
  {
    period: 'Completed in 2020',
    title: 'Intermediate (10+2) – MPC (Mathematics, Physics, Chemistry)',
    institute: 'Vasu Junior College — Bobbili, Andhra Pradesh',
    detail: 'Board of Intermediate Education, Andhra Pradesh | Percentage: 80%',
    Icon: BookOpen,
  },
  {
    period: 'Completed in 2018',
    title: 'Secondary School Certificate (SSC) – 10th',
    institute: 'AP Model School — Perumali, Andhra Pradesh',
    detail: 'Board of Secondary Education, Andhra Pradesh | Percentage: 93%',
    Icon: BookOpen,
  },
]

const FOCUS_AREAS = [
  {
    title: 'Django & Backend Systems',
    desc: 'Building efficient backend systems using Django, clean architecture, and secure authentication.',
    Icon: Server,
  },
  {
    title: 'RESTful APIs & SQL',
    desc: 'Designing RESTful APIs and managing structured data with SQL databases for scalable apps.',
    Icon: Database,
  },
  {
    title: 'Frontend Integration',
    desc: 'Transforming ideas into efficient, user-friendly web applications with smooth frontend–backend integration.',
    Icon: Code2,
  },
  {
    title: 'Data & Automation',
    desc: 'Focused on building intelligent systems that solve real-world problems through data and automation.',
    Icon: Layers,
  },
]

function EducationTimeline() {
  const timelineRef = useRef(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 82%', 'end 68%'],
  })
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 24, restDelta: 0.001 })

  return (
    <div ref={timelineRef} className='ed-timeline'>
      <div aria-hidden className='ed-timeline-track'>
        <m.div
          className='ed-timeline-fill'
          style={reduceMotion ? { transform: 'scaleY(1)' } : { scaleY }}
        />
      </div>

      {EDUCATION.map((item, idx) => {
        const ItemIcon = item.Icon
        return (
          <div key={item.title} className='ed-timeline-item'>
            <span aria-hidden className='ed-timeline-dot' />
            <Card
              tone={PASTEL_SEQUENCE[idx % PASTEL_SEQUENCE.length]}
              tilt
              lift
              index={idx}
              className='ed-edu-card'
            >
              <span aria-hidden className='ed-edu-icon'>
                <ItemIcon size={20} strokeWidth={1.8} />
              </span>
              <div>
                <span className='ed-edu-year'>{item.period}</span>
                <h3 className='ed-edu-title'>{item.title}</h3>
                <p className='ed-edu-institute'>{item.institute}</p>
                <p className='ed-edu-meta'>{item.detail}</p>
              </div>
            </Card>
          </div>
        )
      })}
    </div>
  )
}

export default function AboutMe() {
  const reduceMotion = useReducedMotion()

  return (
    <section className='ed-page' id='about'>
      <div className='ed-wrap'>
        <PageHeader
          role='Profile'
          firstWord='About'
          restTitle='Me'
          description='Python Full-Stack Developer & MCA Graduate focused on clean architecture, Django backends, and intelligent web systems.'
        />

        <div className='ed-about-intro-grid'>
          <Card tone='paper' tilt lift className='ed-about-photo-card'>
            <img
              src='/portrait.png'
              alt='Shanmukha Penta'
              width={1369}
              height={864}
              className='ed-about-photo'
            />
          </Card>

          <m.div
            className='ed-about-bio'
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={reduceMotion ? { duration: 0 } : { delay: 0.25, duration: 0.7, ease: EASE }}
          >
            <p>
              Hi, I&rsquo;m <strong>Shanmukha Penta</strong> — an aspiring{' '}
              <strong>Python Fullstack Developer</strong> and{' '}
              <strong>Django Learning enthusiast</strong>. I enjoy transforming ideas into efficient and user-friendly web applications.
              I&rsquo;m deeply focused on building intelligent systems that solve real-world problems through data and automation.
            </p>
            <p>
              Beyond coding, I focus on building efficient backend systems using <strong>Django</strong>, designing{' '}
              <strong>RESTful APIs</strong>, and managing structured data with <strong>SQL databases</strong>.
              I work on clean architecture, secure authentication, and smooth frontend–backend integration to deliver scalable and maintainable web applications.
            </p>
            <p>
              Recently completed MCA graduate with practical knowledge of Python, Django, REST APIs, and SQL databases.
              Interested in building scalable web applications and learning industry-level development practices.
            </p>
          </m.div>
        </div>

        <SkillBubblesSection />
      </div>

      <DarkMarqueeBand
        rowOne={ROLES_ROW_ONE}
        rowTwo={ROLES_ROW_TWO}
        ariaLabel='Developer roles'
      />

      <div className='ed-wrap'>
        <h2 className='ed-section-heading'>Education</h2>
        <EducationTimeline />

        <h2 className='ed-section-heading'>Focus &amp; Strengths</h2>
        <div className='ed-about-bento'>
          {FOCUS_AREAS.map((area, idx) => {
            const AreaIcon = area.Icon
            return (
              <Card
                key={area.title}
                tone={PASTEL_SEQUENCE[idx % PASTEL_SEQUENCE.length]}
                tilt
                lift
                index={idx}
                className='ed-about-bento-card'
              >
                <div className='ed-skill-card-top'>
                  <span className='ed-skill-card-num'>{String(idx + 1).padStart(2, '0')}</span>
                  <span aria-hidden className='ed-skill-card-icon'>
                    <AreaIcon size={20} strokeWidth={1.8} />
                  </span>
                </div>
                <h3 className='ed-about-bento-title'>{area.title}</h3>
                <p className='ed-about-bento-desc'>{area.desc}</p>
              </Card>
            )
          })}
        </div>

        <div className='ed-about-actions'>
          <h2 className='ed-skills-cta-heading'>Explore more</h2>
          <div className='ed-about-action-btns'>
            <InkButton label='Resume' to='/resume' icon='up-right' />
            <InkButton label='Gallery' to='/gallery' icon='up-right' />
            <InkButton label='Certificates' to='/certificates' icon='up-right' />
            <InkButton label='Contact' to='/contact' icon='up-right' />
          </div>
        </div>
      </div>
    </section>
  )
}

import React, { useEffect, useRef, useState } from 'react'
import { AnimatePresence, m, useReducedMotion, useScroll, useSpring } from 'motion/react'
import {
  Award,
  Briefcase,
  ExternalLink,
  FileText,
  FolderGit2,
  GraduationCap,
  Mail,
  MapPin,
  Maximize2,
  Phone,
  XIcon,
} from 'lucide-react'
import { EASE, InkButton, PageHeader, PASTEL_SEQUENCE, TiltCard, useMediaQuery } from '@/components/editorial/EditorialUI'

const RESUME_TIMELINE = [
  {
    eyebrow: '01 · Academic Foundation',
    title: 'Education',
    tone: 'sunrise',
    Icon: GraduationCap,
    items: [
      {
        title: 'Master of Computer Applications (MCA)',
        sub: 'U.A.S.C (Kakatiya University, Telangana, 2023–2025) · GPA: 7.56',
      },
      {
        title: 'Bachelor of Science (MSCS)',
        sub: "Maharajah's (Autonomous) College (Andhra University, 2023) · Percentage: 80%",
      },
      {
        title: '12th Board — Vasu Junior College',
        sub: 'Board of Intermediate Education AP, 2020 · Percentage: 80%',
      },
      {
        title: '10th Board — AP Model School',
        sub: 'Board of Secondary Education AP, 2018 · Percentage: 93%',
      },
    ],
  },
  {
    eyebrow: '02 · Practical Training',
    title: 'Experience & Internships',
    tone: 'lamp',
    Icon: Briefcase,
    items: [
      {
        title: 'AI/ML Virtual Internship',
        sub: 'VCUBE Software Solutions · 2025',
      },
      {
        title: 'Frontend Development Internship',
        sub: 'APSCHE · 2023',
      },
      {
        title: 'Salesforce Developer Virtual Internship',
        sub: 'SmartInternz / Salesforce · 2022',
      },
      {
        title: 'AWS Solutions Architecture Virtual Experience Program',
        sub: 'Amazon Web Services (Forage) · 2022',
      },
    ],
  },
  {
    eyebrow: '03 · Selected Builds',
    title: 'Projects',
    tone: 'path',
    Icon: FolderGit2,
    items: [
      { title: 'MCA Study Hub', sub: 'Academic Notes & Resource Platform' },
      { title: 'Smart EV Station Locator', sub: 'Python Full Stack Application' },
      { title: 'Smart Canteen Menu System', sub: 'Django Full Stack Ordering System' },
      { title: 'Personal Portfolio Website', sub: 'React Application' },
      { title: 'Smart Traffic Management System (IoT-Based)', sub: 'Role-based analytics & dashboard' },
      { title: 'Food Mart', sub: 'E-Commerce Web Application' },
      { title: 'Event Handler', sub: 'Event Management Web Application' },
    ],
  },
  {
    eyebrow: '04 · Recognition',
    title: 'Certifications & Awards',
    tone: 'days',
    Icon: Award,
    items: [
      { title: 'Webathon – 2nd Prize', sub: '10Coders · 2025' },
      { title: 'Coding Challenge – 2nd Prize', sub: 'College Technical Event · 2025' },
      { title: 'Cisco Data Analytics', sub: 'Cisco Networking Academy · 2025' },
      { title: 'Power BI Workshop', sub: 'OfficeMaster · 2025' },
      { title: "NCC 'C' Certificate", sub: 'National Cadet Corps · 2024' },
    ],
  },
]

const RESUME_SKILLS = [
  'Python',
  'Django',
  'React',
  'MySQL',
  'Javascript',
  'DSA',
  'Git',
  'GitHub',
  'Html5',
  'Css3',
  'Bootstrap',
  'Numpy',
  'Pandas',
  'Matplotlib',
  'PowerBi',
  'Problem Solving',
  'Data Visualization',
  'Teamwork',
  'Adaptability',
  'Creativity',
]

function ResumeTimeline() {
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

      {RESUME_TIMELINE.map((section, idx) => {
        const SectionIcon = section.Icon
        return (
          <div key={section.title} className='ed-timeline-item'>
            <span aria-hidden className='ed-timeline-dot' />
            <TiltCard
              tone={PASTEL_SEQUENCE[idx % PASTEL_SEQUENCE.length]}
              tilt
              lift
              index={idx}
              className='ed-edu-card'
            >
              <span aria-hidden className='ed-edu-icon'>
                <SectionIcon size={20} strokeWidth={1.8} />
              </span>
              <div style={{ flex: 1 }}>
                <span className='ed-edu-year'>{section.eyebrow}</span>
                <h2 className='ed-edu-title'>{section.title}</h2>
                <ul className='ed-resume-card-list'>
                  {section.items.map((item) => (
                    <li key={item.title}>
                      <span className='ed-resume-item-title'>{item.title}</span>
                      <span className='ed-resume-item-sub'>{item.sub}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </TiltCard>
          </div>
        )
      })}
    </div>
  )
}

export default function Resume() {
  const [pdfOpen, setPdfOpen] = useState(false)
  const [flippedSkill, setFlippedSkill] = useState(null)
  const reduceMotion = useReducedMotion()
  const isMobileTablet = useMediaQuery('(max-width: 1023px)')

  useEffect(() => {
    if (!pdfOpen) return
    const root = document.documentElement
    const prev = root.style.overflow
    root.style.overflow = 'hidden'

    const onKeyDown = (event) => {
      if (event.key === 'Escape') setPdfOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)

    return () => {
      root.style.overflow = prev
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [pdfOpen])

  return (
    <section className='ed-page' id='resume'>
      <div className='ed-wrap'>
        <PageHeader
          role='Curriculum Vitae'
          firstWord='My'
          restTitle='Resume'
          description='A quick glance at my journey — MCA graduate seeking opportunities to build scalable Python & React web applications.'
        />

        <div className='ed-resume-top'>
          {/* Left: 3D Stacked Paper Resume */}
          <m.div
            className='ed-resume-stack'
            initial={
              reduceMotion
                ? false
                : isMobileTablet
                  ? { opacity: 0, rotateY: -22, rotateX: 14, y: 24, transformPerspective: 1100 }
                  : false
            }
            animate={isMobileTablet ? { opacity: 1, rotateY: 0, rotateX: 0, y: 0 } : undefined}
            transition={reduceMotion ? { duration: 0 } : { duration: 0.78, ease: EASE }}
          >
            <span aria-hidden className='ed-resume-backsheet ed-resume-backsheet--1' />
            <span aria-hidden className='ed-resume-backsheet ed-resume-backsheet--2' />

            <button
              type='button'
              className='ed-resume-paper-btn'
              onClick={() => setPdfOpen(true)}
              aria-label='Open full-size resume PDF'
            >
              <TiltCard tone='sheet' tilt lift interactive className='ed-resume-sheet'>
                <div className='ed-resume-sheet-eyebrow'>
                  <span>Curriculum Vitae</span>
                  <span>2025 Edition</span>
                </div>

                <h2 className='ed-resume-sheet-name'>SHANMUKHA PENTA</h2>
                <p className='ed-resume-sheet-degree'>
                  Master of Computer Applications (MCA) | University Arts and Science College, Kakatiya University
                </p>

                <div className='ed-resume-sheet-meta'>
                  <span>
                    <MapPin size={14} /> Hanumakonda, Warangal, Telangana
                  </span>
                  <span>
                    <Mail size={14} /> pentashanmukha2002@gmail.com
                  </span>
                  <span>
                    <Phone size={14} /> +91 8096085857
                  </span>
                </div>

                <span className='ed-resume-summary-label'>Professional Summary</span>
                <p className='ed-resume-summary-text'>
                  MCA graduate with practical experience in Python-based full-stack development,
                  including Django, RESTful services, and SQL. Seeking an entry-level role to
                  contribute to scalable web applications. I am passionate about learning new
                  technologies and seeking opportunities to contribute to real-world software
                  projects as a Python Full-Stack Developer.
                </p>

                <span className='ed-resume-open-hint'>
                  <Maximize2 size={15} /> Click sheet to open full-size PDF
                </span>
              </TiltCard>
            </button>
          </m.div>

          {/* Right: Sticky Action Panel */}
          <aside className='ed-resume-sidebar'>
            <h2 className='ed-resume-sidebar-title'>Resume Actions</h2>

            <div className='ed-resume-sidebar-actions'>
              <InkButton
                label='Download'
                href='/resume.pdf'
                download='Shanmukha_Penta_Resume.pdf'
                icon='right'
              />
              <InkButton
                label='View PDF'
                onClick={() => setPdfOpen(true)}
                icon='up-right'
              />
              <InkButton
                label='Contact'
                to='/contact'
                icon='up-right'
              />
            </div>

            <div className='ed-resume-sidebar-links'>
              <a
                href='https://leetcode.com/u/Shanmukha1653/'
                target='_blank'
                rel='noreferrer'
                className='ed-resume-profile-link'
              >
                <ExternalLink size={14} />
                <span>LeetCode</span>
              </a>
              <a
                href='https://github.com/shannu1653'
                target='_blank'
                rel='noreferrer'
                className='ed-resume-profile-link'
              >
                <ExternalLink size={14} />
                <span>GitHub</span>
              </a>
              <a
                href='https://www.linkedin.com/in/shanmukhapenta/'
                target='_blank'
                rel='noreferrer'
                className='ed-resume-profile-link'
              >
                <ExternalLink size={14} />
                <span>LinkedIn</span>
              </a>
            </div>
          </aside>
        </div>
      </div>

      <div className='ed-wrap'>
        <h2 className='ed-section-heading'>Timeline &amp; Credentials</h2>
        <ResumeTimeline />

        <div className='ed-resume-skills-section'>
          <h2 className='ed-section-heading'>Core Skills</h2>
          <div className='ed-flip-pills'>
            {RESUME_SKILLS.map((skill) => {
              const isFlipped = flippedSkill === skill
              return (
                <button
                  type='button'
                  key={skill}
                  className={`ed-flip-pill${isFlipped ? ' is-flipped' : ''}`}
                  aria-pressed={isFlipped}
                  onClick={() => setFlippedSkill((prev) => (prev === skill ? null : skill))}
                >
                  <span className='ed-flip-pill-inner'>
                    <span className='ed-flip-pill-face ed-flip-pill-front'>
                      <span aria-hidden className='ed-skill-pill-dot' />
                      <span>{skill}</span>
                    </span>
                    <span aria-hidden className='ed-flip-pill-face ed-flip-pill-back'>
                      <span className='ed-skill-pill-dot' />
                      <span>{skill}</span>
                    </span>
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {isMobileTablet && (
        <div className='ed-resume-sticky-bar'>
          <InkButton
            label='Download Resume'
            href='/resume.pdf'
            download='Shanmukha_Penta_Resume.pdf'
            icon='right'
          />
          <InkButton
            label='View PDF'
            size='sm'
            onClick={() => setPdfOpen(true)}
            icon='up-right'
          />
        </div>
      )}

      <AnimatePresence>
        {pdfOpen && (
          <m.div
            role='dialog'
            aria-modal='true'
            aria-label='Full resume PDF preview'
            className='ed-modal-backdrop'
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.25, ease: EASE }}
            onClick={(event) => {
              if (event.target === event.currentTarget) setPdfOpen(false)
            }}
          >
            <m.div
              className='ed-modal-panel'
              initial={reduceMotion ? false : { opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.3, ease: EASE }}
            >
              <div className='ed-modal-head'>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontWeight: 600 }}>
                  <FileText size={18} /> Shanmukha Penta — Resume.pdf
                </span>
                <div className='ed-modal-actions'>
                  <InkButton
                    label='Download'
                    href='/resume.pdf'
                    download='Shanmukha_Penta_Resume.pdf'
                    size='sm'
                  />
                  <button
                    type='button'
                    className='ed-modal-close'
                    aria-label='Close resume preview'
                    onClick={() => setPdfOpen(false)}
                  >
                    <XIcon size={18} />
                  </button>
                </div>
              </div>
              <iframe src='/resume.pdf' title='Resume PDF' className='ed-modal-frame' />
            </m.div>
          </m.div>
        )}
      </AnimatePresence>
    </section>
  )
}

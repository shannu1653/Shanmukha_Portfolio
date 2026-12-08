import React, { useRef } from 'react'
import { m, useReducedMotion, useScroll, useTransform } from 'motion/react'
import {
  Card,
  InkButton,
  PageHeader,
  PASTEL_SEQUENCE,
  Tag,
  useMediaQuery,
} from '@/components/editorial/EditorialUI'

const PROJECTS = [
  {
    title: 'Personal Portfolio',
    desc: 'Modern responsive developer portfolio with gallery, certificates, resume and UI animations.',
    ss: '/gallery/portfolio.png',
    tech: ['React', 'Vite', 'CSS', 'Framer Motion'],
    live: 'https://shanmukha-portfolio-three.vercel.app',
    code: 'https://github.com/shannu1653/Shanmukha_Portfolio',
  },
  {
    title: 'MCA Study Hub',
    desc: 'Full-stack academic platform for MCA students to upload, download notes & previous year papers with JWT auth and admin panel.',
    ss: '/gallery/mcastudyhub.png',
    tech: ['React', 'Django REST', 'MySQL', 'JWT'],
    live: 'https://mca-study-hub.vercel.app',
    code: 'https://github.com/shannu1653/mca-study-hub.git',
  },
  {
    title: 'Smart EV Station Locator',
    desc: 'Python full-stack application to locate nearby EV charging stations with admin dashboard.',
    ss: '/gallery/smartev.png',
    tech: ['JavaScript', 'Django REST', 'MySQL', 'JWT'],
    live: 'https://tharun123-dev.github.io/EVStationLocatorr/frontend/index.html',
    code: 'https://github.com/shannu1653/EVStationLocator.git',
  },
  {
    title: 'Smart Canteen Menu',
    desc: 'Food ordering and management system for colleges with admin control and student dashboard.',
    ss: '/gallery/smartcanteen.jpeg',
    tech: ['Python', 'Django', 'HTML', 'CSS'],
    live: 'https://smart-menu-canteen.onrender.com/',
    code: 'https://github.com/shannu1653/smart_menu_canteen.git',
  },
  {
    title: 'Event Handler',
    desc: 'Event booking platform with auth, wishlist, filters, CRUD events and localStorage powered flow.',
    ss: '/gallery/eventhandler.png',
    tech: ['JavaScript', 'HTML', 'CSS', 'Bootstrap'],
    live: 'https://shannu1653.github.io/Event_Handling',
    code: 'https://github.com/shannu1653/Event_Handling.git',
  },
  {
    title: 'Traffic Management System',
    desc: 'Role-based dashboard system for admins, officers and users with charts, analytics and JWT auth.',
    ss: '/gallery/traffic.png',
    tech: ['React', 'Django', 'MySQL'],
    live: '#',
    code: 'https://github.com/shannu1653/traffic-management-system-backend.git',
  },
  {
    title: 'FoodMart',
    desc: 'CSV profiling tool for data analysis and visualization.',
    ss: '/gallery/foodmart.png',
    tech: ['HTML', 'CSS', 'Bootstrap'],
    live: 'https://shannu1653.github.io/Farm2Home/',
    code: 'https://github.com/shannu1653/Farm2Home.git',
  },
]

function ProjectCardContent({ project, idx }) {
  return (
    <>
      <div className='ed-project-media'>
        <img
          src={project.ss}
          alt={project.title}
          loading='lazy'
          decoding='async'
          className='ed-project-img'
        />
      </div>

      <div className='ed-project-body'>
        <span className='ed-project-index'>
          Project {String(idx + 1).padStart(2, '0')}
        </span>
        <h2 className='ed-project-title'>{project.title}</h2>
        <p className='ed-project-desc'>{project.desc}</p>

        <div className='ed-project-tags'>
          {project.tech.map((tech) => (
            <Tag key={tech}>{tech}</Tag>
          ))}
        </div>

        <div className='ed-project-actions'>
          <InkButton
            label='Code'
            href={project.code}
            external
            size='sm'
            icon='right'
            ariaLabel={`View source code for ${project.title}`}
          />
          {project.live && project.live !== '#' && (
            <InkButton
              label='Live'
              href={project.live}
              external
              size='sm'
              icon='up-right'
              ariaLabel={`Open live demo for ${project.title}`}
            />
          )}
        </div>
      </div>
    </>
  )
}

function StackedMobileProjectCard({ project, idx }) {
  const wrapRef = useRef(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: wrapRef,
    offset: ['start 18%', 'end 10%'],
  })
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.94])
  const rotateX = useTransform(scrollYProgress, [0, 1], [0, -5])
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0.86])
  const stickyOffset = Math.min(idx, 3) * 10

  return (
    <div
      ref={wrapRef}
      className='ed-project-stack-item'
      style={{
        top: `calc(74px + env(safe-area-inset-top, 0px) + ${stickyOffset}px)`,
        zIndex: idx + 1,
      }}
    >
      <m.div
        style={
          reduceMotion
            ? undefined
            : { scale, rotateX, opacity, transformPerspective: 1000, transformOrigin: 'top center' }
        }
      >
        <Card
          tone={PASTEL_SEQUENCE[idx % PASTEL_SEQUENCE.length]}
          tilt
          index={idx}
          className='ed-project-card ed-project-card--stacked'
        >
          <ProjectCardContent project={project} idx={idx} />
        </Card>
      </m.div>
    </div>
  )
}

export default function Projects() {
  const isMobileTablet = useMediaQuery('(max-width: 1023px)')

  return (
    <section className='ed-page' id='projects'>
      <div className='ed-wrap'>
        <PageHeader
          role='Selected Work'
          firstWord='Featured'
          restTitle='Projects'
          description='A collection of my full-stack web applications and backend systems built with React, Python, Django, and MySQL.'
        />

        {isMobileTablet ? (
          <div className='ed-projects-stack'>
            {PROJECTS.map((project, idx) => (
              <StackedMobileProjectCard key={project.title} project={project} idx={idx} />
            ))}
          </div>
        ) : (
          <div className='ed-projects-grid'>
            {PROJECTS.map((project, idx) => (
              <Card
                key={project.title}
                tone={PASTEL_SEQUENCE[idx % PASTEL_SEQUENCE.length]}
                tilt
                index={idx}
                className='ed-project-card'
              >
                <ProjectCardContent project={project} idx={idx} />
              </Card>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

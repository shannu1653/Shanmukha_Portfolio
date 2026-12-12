import React from 'react'
import Elias from '@/components/ui/elias-author-hero'

const FEATURED_PROJECTS = [
  {
    label: 'Featured Project',
    title: 'Personal Portfolio',
    coverLines: ['Personal', 'Portfolio'],
    topics: ['React', 'Vite', 'Motion'],
    art: 'sunrise',
    colors: { cover: '#f8dccb', type: '#171412', spine: '#ff4829' },
    chapter: 'Overview',
    chapterTitle: 'Personal Portfolio',
    text: 'Modern responsive developer portfolio with gallery, certificates, resume and UI animations.',
    href: 'https://shanmukhapenta.vercel.app',
  },
  {
    label: 'Featured Project',
    title: 'MCA Study Hub',
    coverLines: ['MCA', 'Study Hub'],
    topics: ['React', 'Django', 'MySQL'],
    art: 'lamp',
    colors: { cover: '#d3e3d2', type: '#171412', spine: '#171412' },
    chapter: 'Overview',
    chapterTitle: 'MCA Study Hub',
    text: 'Full-stack academic platform for MCA students to upload and download notes & PYQs with JWT auth and admin panel.',
    href: 'https://mca-study-hub.vercel.app',
  },
  {
    label: 'Featured Project',
    title: 'Smart EV Station Locator',
    coverLines: ['Smart EV', 'Locator'],
    topics: ['JavaScript', 'Django', 'MySQL'],
    art: 'path',
    colors: { cover: '#e2daf0', type: '#171412', spine: '#ff4829' },
    chapter: 'Overview',
    chapterTitle: 'Smart EV Station Locator',
    text: 'Python full-stack application to locate nearby EV charging stations with an admin dashboard.',
    href: 'https://tharun123-dev.github.io/EVStationLocatorr/frontend/index.html',
  },
  {
    label: 'Featured Project',
    title: 'Smart Canteen Menu',
    coverLines: ['Smart', 'Canteen'],
    topics: ['Python', 'Django', 'CSS'],
    art: 'days',
    colors: { cover: '#d3e6f1', type: '#171412', spine: '#171412' },
    chapter: 'Overview',
    chapterTitle: 'Smart Canteen Menu',
    text: 'Food ordering and management system for colleges with admin control and student dashboard.',
    href: 'https://smart-menu-canteen.onrender.com/',
  },
]

export default function Home() {
  return (
    <Elias
      hideNav
      hideCursor
      brand={{ name: 'SP', href: '/' }}
      navLinks={{
        left: [
          { label: 'Home', href: '/', active: true },
          { label: 'Projects', href: '/projects' },
          { label: 'Skills', href: '/skills' },
        ],
        right: [
          { label: 'About', href: '/about' },
          { label: 'Resume', href: '/resume' },
          { label: 'Blog', href: '/blog' },
        ],
      }}
      navCta={{ label: 'Contact', href: '/contact' }}
      navStatus={{ label: '', detail: '' }}
      name={{ first: 'Penta', last: 'Shanmukha' }}
      intro={{
        roles: ['Software Engineer', 'Python Developer', 'AI Enthusiast'],
        headline: ['Building web apps', 'with Python, Django', 'and React.'],
        description:
          'Software Engineer based in Vizianagaram, India, working with Python, Django, AI, and computer vision.',
      }}
      portrait={{
        src: '/portrait.png',
        alt: 'Shanmukha Penta – Software Engineer at Datapoint',
        width: 1100,
        height: 1430,
      }}
      books={FEATURED_PROJECTS}
      bookCard={{
        href: '/projects',
        open: 'Open',
        close: 'Close and show the next project',
        folio: '1',
      }}
      letter={{
        eyebrow: 'A letter to tomorrow',
        greeting: 'Dear tomorrow,',
        stamp: 'Seal & Send',
        postmark: 'Tomorrow',
        seal: 'S',
        sealing: 'Sealing',
        messages: [
          'I will solve one DSA problem before breakfast.',
          'I will ship one small feature and test it well.',
          'I will learn one thing I did not know today.',
        ],
        counter: 'Letter',
      }}
      socialLinks={[
        { label: 'GitHub', href: 'https://github.com/shannu1653' },
        { label: 'LinkedIn', href: 'https://www.linkedin.com/in/shanmukhapenta/' },
      ]}
    />
  )
}

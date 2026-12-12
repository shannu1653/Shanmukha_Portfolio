import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

const SITE_URL = 'https://shanmukhapenta.vercel.app'

const DEFAULT_OG_IMAGE = `${SITE_URL}/portrait.png`
const DEFAULT_OG_IMAGE_ALT = 'Shanmukha Penta – Software Engineer at Datapoint'

export const ROUTE_SEO = {
  '/': {
    title: 'Shanmukha Penta | Software Engineer | Python Django Developer',
    description:
      'Shanmukha Penta — Software Engineer specializing in Python, Django, AI, and Machine Learning. Explore projects, technical skills, and resume.',
    canonical: `${SITE_URL}/`,
    image: DEFAULT_OG_IMAGE,
    imageAlt: DEFAULT_OG_IMAGE_ALT,
  },
  '/about': {
    title: 'About Shanmukha Penta | Software Engineer & Python Developer',
    description:
      'About Shanmukha Penta, an MCA graduate and Software Engineer focused on Python, Django, REST APIs, Artificial Intelligence, and Machine Learning.',
    canonical: `${SITE_URL}/about`,
    image: DEFAULT_OG_IMAGE,
    imageAlt: DEFAULT_OG_IMAGE_ALT,
  },
  '/projects': {
    title: 'Projects | Shanmukha Penta — Python, Django & React Portfolio',
    description:
      'Explore full-stack projects by Shanmukha Penta built with Python, Django, Django REST Framework, React, and MySQL, including MCA Study Hub.',
    canonical: `${SITE_URL}/projects`,
    image: `${SITE_URL}/gallery/portfolio.png`,
    imageAlt: 'Featured projects preview from Shanmukha Penta portfolio',
  },
  '/skills': {
    title: 'Technical Skills | Shanmukha Penta — Python, Django & AI',
    description:
      "View Shanmukha Penta's software engineering stack: Python, Django, Django REST Framework, React.js, JavaScript, MySQL, REST APIs, and Machine Learning tools.",
    canonical: `${SITE_URL}/skills`,
    image: DEFAULT_OG_IMAGE,
    imageAlt: DEFAULT_OG_IMAGE_ALT,
  },
  '/resume': {
    title: 'Resume | Shanmukha Penta — Software Engineer & Django Developer',
    description:
      "Review and download Shanmukha Penta's resume covering MCA education, AI/ML and frontend internships, and Python, Django, and web development projects.",
    canonical: `${SITE_URL}/resume`,
    image: DEFAULT_OG_IMAGE,
    imageAlt: DEFAULT_OG_IMAGE_ALT,
  },
  '/certificates': {
    title: 'Certificates & Awards | Shanmukha Penta',
    description:
      "View Shanmukha Penta's certifications, internships, and hackathon awards in AI, Machine Learning, Data Analytics, AWS, and Web Development.",
    canonical: `${SITE_URL}/certificates`,
    image: `${SITE_URL}/certs/webathon.jpg`,
    imageAlt: 'Technical certificate and hackathon award earned by Shanmukha Penta',
  },
  '/gallery': {
    title: 'Photo & Project Gallery | Shanmukha Penta',
    description:
      "Browse Shanmukha Penta's photo gallery showcasing software projects, technology exhibitions, NCC camps, hackathon awards, and travel photography.",
    canonical: `${SITE_URL}/gallery`,
    image: `${SITE_URL}/images/shanmukha-penta/shanmukha-penta-himtex-guest-area-professional-portrait-hyderabad.jpeg`,
    imageAlt: 'Shanmukha Penta in business-casual attire at HIMTEX Hyderabad',
  },
  '/blog': {
    title: 'Engineering Blog & Notes | Shanmukha Penta',
    description:
      "Read Shanmukha Penta's reflections on Artificial Intelligence, Machine Learning in healthcare, clean code, software engineering, and web design.",
    canonical: `${SITE_URL}/blog`,
    image: DEFAULT_OG_IMAGE,
    imageAlt: DEFAULT_OG_IMAGE_ALT,
  },
  '/contact': {
    title: 'Contact Shanmukha Penta | Software Engineer',
    description:
      'Get in touch with Shanmukha Penta for Software Engineer, Python Developer, Django Developer, and full-stack web development opportunities or collaborations.',
    canonical: `${SITE_URL}/contact`,
    image: DEFAULT_OG_IMAGE,
    imageAlt: DEFAULT_OG_IMAGE_ALT,
  },
}

function normalizePath(pathname) {
  if (!pathname || pathname === '/') return '/'
  return pathname.replace(/\/+$/, '') || '/'
}

function upsertMeta(attrName, attrValue, content) {
  const selector = `meta[${attrName}="${attrValue}"]`
  const matches = document.head.querySelectorAll(selector)
  let tag = matches[0]

  for (let i = 1; i < matches.length; i += 1) {
    matches[i].remove()
  }

  if (!tag) {
    tag = document.createElement('meta')
    tag.setAttribute(attrName, attrValue)
    document.head.appendChild(tag)
  }

  tag.setAttribute('content', content)
}

function upsertCanonical(href) {
  const matches = document.head.querySelectorAll('link[rel="canonical"]')
  let link = matches[0]

  for (let i = 1; i < matches.length; i += 1) {
    matches[i].remove()
  }

  if (!link) {
    link = document.createElement('link')
    link.setAttribute('rel', 'canonical')
    document.head.appendChild(link)
  }

  link.setAttribute('href', href)
}

function removeTag(selector) {
  const matches = document.head.querySelectorAll(selector)
  for (const match of matches) {
    match.remove()
  }
}

export default function RouteSeo() {
  const { pathname } = useLocation()

  useEffect(() => {
    const normalized = normalizePath(pathname)
    const seo = ROUTE_SEO[normalized]
    const isKnownRoute = Boolean(seo)

    const title = isKnownRoute ? seo.title : 'Page Not Found | Shanmukha Penta'
    const description = isKnownRoute
      ? seo.description
      : "The requested page could not be found on Shanmukha Penta's portfolio."
    const image = isKnownRoute ? seo.image : DEFAULT_OG_IMAGE
    const imageAlt = isKnownRoute ? seo.imageAlt : DEFAULT_OG_IMAGE_ALT
    const robots = isKnownRoute ? 'index, follow' : 'noindex, nofollow'

    document.title = title
    upsertMeta('name', 'description', description)
    upsertMeta('name', 'robots', robots)

    if (isKnownRoute) {
      upsertCanonical(seo.canonical)
      upsertMeta('property', 'og:url', seo.canonical)
    } else {
      removeTag('link[rel="canonical"]')
      removeTag('meta[property="og:url"]')
    }

    upsertMeta('property', 'og:title', title)
    upsertMeta('property', 'og:description', description)
    upsertMeta('property', 'og:type', 'website')
    upsertMeta('property', 'og:image', image)
    upsertMeta('property', 'og:image:alt', imageAlt)

    upsertMeta('name', 'twitter:card', 'summary_large_image')
    upsertMeta('name', 'twitter:title', title)
    upsertMeta('name', 'twitter:description', description)
    upsertMeta('name', 'twitter:image', image)
    upsertMeta('name', 'twitter:image:alt', imageAlt)
  }, [pathname])

  return null
}

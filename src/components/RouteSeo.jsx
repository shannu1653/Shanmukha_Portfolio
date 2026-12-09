import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

const SITE_URL = 'https://shanmukha-portfolio-three.vercel.app'

const DEFAULT_OG_IMAGE = `${SITE_URL}/portrait.png`

export const ROUTE_SEO = {
  '/': {
    title: 'Shanmukha Penta | Software Engineer | Python Django Developer',
    description:
      "Explore Shanmukha Penta's professional portfolio. Software Engineer at Datapoint specializing in Python, Django, Machine Learning, Artificial Intelligence, Deep Learning and Web Development. Explore projects, technical skills and professional experience.",
    canonical: `${SITE_URL}/`,
    image: DEFAULT_OG_IMAGE,
  },
  '/about': {
    title: 'About Shanmukha Penta | Software Engineer & Python Developer',
    description:
      'Learn about Shanmukha Penta, a Software Engineer and MCA graduate specializing in Python, Django, Django REST Framework, Artificial Intelligence, and Machine Learning web development.',
    canonical: `${SITE_URL}/about`,
    image: DEFAULT_OG_IMAGE,
  },
  '/projects': {
    title: 'Projects | Shanmukha Penta — Python, Django & React Portfolio',
    description:
      'Explore full-stack web development projects by Shanmukha Penta built with Python, Django, Django REST Framework, React, and MySQL, including MCA Study Hub and Smart EV Station Locator.',
    canonical: `${SITE_URL}/projects`,
    image: `${SITE_URL}/gallery/portfolio.png`,
  },
  '/skills': {
    title: 'Technical Skills | Shanmukha Penta — Python, Django & AI',
    description:
      "View Shanmukha Penta's software engineering stack: Python, Django, Django REST Framework, React.js, JavaScript, MySQL, REST APIs, and Machine Learning tools.",
    canonical: `${SITE_URL}/skills`,
    image: DEFAULT_OG_IMAGE,
  },
  '/resume': {
    title: 'Resume | Shanmukha Penta — Software Engineer & Django Developer',
    description:
      "Review and download Shanmukha Penta's resume covering MCA education, AI/ML and frontend internships, and Python, Django, and web development projects.",
    canonical: `${SITE_URL}/resume`,
    image: DEFAULT_OG_IMAGE,
  },
  '/certificates': {
    title: 'Certificates & Awards | Shanmukha Penta',
    description:
      "Explore Shanmukha Penta's technical certifications, internships, and hackathon awards across Artificial Intelligence, Machine Learning, Data Analytics, AWS, and Web Development.",
    canonical: `${SITE_URL}/certificates`,
    image: `${SITE_URL}/certs/webathon.jpg`,
  },
  '/gallery': {
    title: 'Photo & Project Gallery | Shanmukha Penta',
    description:
      "Browse visual highlights of Shanmukha Penta's software engineering projects, hackathon achievements, NCC leadership camps, and personal milestones.",
    canonical: `${SITE_URL}/gallery`,
    image: `${SITE_URL}/gallery/golconda1.jpg`,
  },
  '/blog': {
    title: 'Engineering Blog & Notes | Shanmukha Penta',
    description:
      "Read Shanmukha Penta's reflections on Artificial Intelligence, Machine Learning in healthcare, clean code, software engineering, and web design.",
    canonical: `${SITE_URL}/blog`,
    image: DEFAULT_OG_IMAGE,
  },
  '/contact': {
    title: 'Contact Shanmukha Penta | Software Engineer',
    description:
      'Get in touch with Shanmukha Penta for Software Engineer, Python Developer, Django Developer, and full-stack web development opportunities or collaborations.',
    canonical: `${SITE_URL}/contact`,
    image: DEFAULT_OG_IMAGE,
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

    upsertMeta('name', 'twitter:card', 'summary_large_image')
    upsertMeta('name', 'twitter:title', title)
    upsertMeta('name', 'twitter:description', description)
    upsertMeta('name', 'twitter:image', image)
  }, [pathname])

  return null
}

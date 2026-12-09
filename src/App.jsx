import React from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { domAnimation, LazyMotion } from 'motion/react'
import Navbar from './components/Navbar'
import RouteSeo from './components/RouteSeo'
import { CustomCursor, Footer, PageTransition } from './components/editorial/EditorialUI'
import Home from './pages/Home'
import Projects from './pages/Projects'
import Gallery from './pages/Gallery'
import Certificates from './pages/Certificates'
import Blog from './pages/Blog'
import Resume from './pages/Resume'
import About from './pages/About'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'
import SkillNetwork from './pages/Skills'

export default function App() {
  const { pathname } = useLocation()
  const isHome = pathname === '/'

  const routes = (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/projects" element={<Projects />} />
      <Route path="/gallery" element={<Gallery />} />
      <Route path="/skills" element={<SkillNetwork />} />
      <Route path="/certificates" element={<Certificates />} />
      <Route path="/blog" element={<Blog />} />
      <Route path="/resume" element={<Resume />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )

  return (
    <LazyMotion features={domAnimation}>
      <div className="app">
        <RouteSeo />
        <CustomCursor />
        <PageTransition routeKey={pathname} />
        <Navbar />
        {isHome ? (
          <div style={{ flex: 1 }}>{routes}</div>
        ) : (
          <main style={{ flex: 1 }}>{routes}</main>
        )}
        <Footer />
      </div>
    </LazyMotion>
  )
}

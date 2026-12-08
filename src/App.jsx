import React from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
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
      <Route path="/about" element={<About />} /> {/* ✅ fixed lowercase */}
      <Route path="/contact" element={<Contact />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )

  return (
    <div className="app">
      {!isHome && <Navbar />}
      {isHome ? (
        <div style={{ flex: 1 }}>{routes}</div>
      ) : (
        <main style={{ flex: 1 }}>{routes}</main>
      )}
      {!isHome && (
        <footer className="footer">
          © {new Date().getFullYear()} Shanmukha Penta — Built with React
        </footer>
      )}
    </div>
  )
}

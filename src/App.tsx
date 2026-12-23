import { useEffect } from 'react'
import { BrowserRouter, HashRouter, Route, Routes, useLocation } from 'react-router-dom'
import { I18nProvider } from './i18n/I18nProvider'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Projects from './pages/Projects'
import ProjectPage from './pages/ProjectPage'
import NotFound from './pages/NotFound'
import FlamePage from './pages/FlamePage'
import Cursor from './components/Cursor'
import { scrollToTop, startSmoothScroll } from './lib/smooth'

// No deploy (Vercel) usa URLs limpas; no preview do Claude usa hash (#/projetos).
const Router = __HASH_ROUTER__ ? HashRouter : BrowserRouter

function ScrollToTop() {
  const { pathname, state } = useLocation() as { pathname: string; state: { scrollTo?: string } | null }
  useEffect(() => { if (!state?.scrollTo) scrollToTop(true) }, [pathname, state])
  return null
}

export default function App() {
  useEffect(() => startSmoothScroll(), [])
  return (
    <I18nProvider>
      <Router>
        <ScrollToTop />
        <Cursor />
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projetos" element={<Projects />} />
          <Route path="/projetos/:slug" element={<ProjectPage />} />
          <Route path="/flame" element={<FlamePage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <Footer />
      </Router>
    </I18nProvider>
  )
}

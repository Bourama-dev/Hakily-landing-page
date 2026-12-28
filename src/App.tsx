import { Link, Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Backdrop from './components/Backdrop'
import usePixelPageView from './hooks/usePixelPageView'
import VSL from './pages/VSL'
import Confirmation from './pages/Confirmation'
import Offer from './pages/Offer'
import CompanyInfo from './pages/CompanyInfo'
import ServicePage from './pages/ServicePage'
import { servicePages } from './data/servicePages'
import SiteFooter from './components/SiteFooter'

function ScrollToHash() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (!hash) return
    const targetId = decodeURIComponent(hash.slice(1))
    window.requestAnimationFrame(() => {
      document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' })
    })
  }, [pathname, hash])

  return null
}

function NotFound() {
  return (
    <section className="mx-auto max-w-3xl px-4 pt-36 pb-20 text-center">
      <h1 className="text-[clamp(34px,4.6vw,52px)] leading-tight font-bold">Page introuvable</h1>
      <Link to="/" className="mt-8 inline-block underline underline-offset-4 hover:text-blue">
        Retour à l’accueil
      </Link>
    </section>
  )
}

function App() {
  usePixelPageView()

  return (
    <>
      <Backdrop />
      <ScrollToHash />
      <main className="pb-20 md:pb-0">
        <Routes>
          <Route path="*" element={<NotFound />} />
          <Route path="/" element={<VSL />} />
          <Route path="/confirmation" element={<Confirmation />} />
          <Route path="/offer" element={<Offer />} />
          {servicePages.map((page) => (
            <Route key={page.path} path={page.path} element={<ServicePage page={page} />} />
          ))}
          <Route path="/mentions-legales" element={<CompanyInfo kind="mentions" />} />
          <Route path="/confidentialite" element={<CompanyInfo kind="privacy" />} />
          <Route path="/conditions" element={<CompanyInfo kind="terms" />} />
        </Routes>
      </main>
      <SiteFooter />
    </>
  )
}

export default App

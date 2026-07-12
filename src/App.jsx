import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/layout/Navbar'
import LoadingScreen from './components/layout/LoadingScreen'
import ScrollProgressBar from './components/layout/ScrollProgressBar'
import CursorEffect from './components/layout/CursorEffect'
import { lazy, Suspense } from 'react'
import Footer from './components/layout/Footer'

const Home = lazy(() => import('./pages/Home'))
const ProjectDetail = lazy(() => import('./pages/ProjectDetail'))
const Resume = lazy(() => import('./pages/Resume'))

function App() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1200)
    return () => clearTimeout(timer)
  }, [])

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-white dark:bg-[#0A0A0F] transition-colors duration-300">
        <LoadingScreen isLoading={isLoading} />
        <ScrollProgressBar />
        <CursorEffect />
        <Navbar />
        <main className="pt-20">
          <Suspense fallback={<div className="min-h-screen" />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/projects/:slug" element={<ProjectDetail />} />
              <Route path="/resume" element={<Resume />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App
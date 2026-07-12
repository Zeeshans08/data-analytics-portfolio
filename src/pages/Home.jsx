import Hero from '../components/sections/Hero'
import About from '../components/sections/About'
import Skills from '../components/sections/Skills'
import Education from '../components/sections/Education'
import Certificates from '../components/sections/Certificates'
import Projects from '../components/sections/Projects'
import Contact from '../components/sections/Contact'
import SEO from '../lib/seo.jsx'

function Home() {
  return (
    <>
      <SEO
        title="Home"
        description="Zeeshan Shah — Data Analyst specializing in SQL, Python, and Power BI. Explore data analytics case studies, dashboards, and business insights."
        url="/"
      />
      <Hero />
      <Projects />
      <About />
      <Skills />
      <Education />
      <Certificates />
      <Contact />
    </>
  )
}

export default Home
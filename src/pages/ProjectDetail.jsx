import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Code2, ExternalLink } from 'lucide-react'
import { PROJECTS } from '../data/projects'
import ProjectDetailSection from '../components/projects/ProjectDetailSection'
import InsightList from '../components/projects/InsightList'
import SEO from '../lib/seo.jsx'

const NAV_SECTIONS = [
  { id: 'overview', label: 'Overview' },
  { id: 'data', label: 'Data' },
  { id: 'eda', label: 'EDA' },
  { id: 'sql-python', label: 'SQL & Python' },
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'insights', label: 'Insights' },
]

function ProjectDetail() {
  const { slug } = useParams()
  const projectIndex = PROJECTS.findIndex((p) => p.slug === slug)
  const project = PROJECTS[projectIndex]

  if (!project) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <p className="text-black dark:text-white text-xl">Project not found.</p>
        <Link to="/" className="text-[#8B5CF6] font-medium">← Back to Home</Link>
      </div>
    )
  }

  const prevProject = PROJECTS[projectIndex - 1]
  const nextProject = PROJECTS[projectIndex + 1]

  return (
    <div className="min-h-screen pt-28 pb-20 px-6">
      <SEO title={project.title} description={project.summary} url={`/projects/${project.slug}`} />
      <div className="max-w-4xl mx-auto">
        <Link to="/#projects" className="inline-flex items-center gap-2 text-sm text-black/60 dark:text-white/60 hover:text-[#8B5CF6] transition-colors mb-8">
          <ArrowLeft className="w-4 h-4" /> Back to Projects
        </Link>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <span className="text-sm font-semibold tracking-widest uppercase text-[#8B5CF6] mb-3 block">{project.domain}</span>
          <h1 className="text-4xl md:text-5xl font-bold text-black dark:text-white mb-4">{project.title}</h1>
          <p className="text-lg text-black/60 dark:text-white/60 mb-6">{project.summary}</p>

          <div className="flex flex-wrap gap-2 mb-6">
            {project.tools.map((tool) => (
              <span key={tool} className="px-3 py-1 rounded-full text-xs font-medium bg-black/5 dark:bg-white/5 text-black/70 dark:text-white/70">{tool}</span>
            ))}
          </div>

          <div className="flex gap-4 mb-12">
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-black/10 dark:border-white/10 text-black dark:text-white text-sm font-semibold hover:bg-black/5 dark:hover:bg-white/5 transition-colors">
              <Code2 className="w-4 h-4" /> GitHub Repo
            </a>
            <a href={project.liveDemoUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#6366F1] via-[#8B5CF6] to-[#EC4899] text-white text-sm font-semibold hover:scale-105 transition-transform">
              <ExternalLink className="w-4 h-4" /> Live Demo
            </a>
          </div>

          <div className="aspect-video rounded-2xl bg-gradient-to-br from-[#6366F1]/20 via-[#8B5CF6]/20 to-[#EC4899]/20 border border-black/10 dark:border-white/10 flex items-center justify-center mb-12">
            <span className="text-black/30 dark:text-white/30 text-sm font-medium">Dashboard Preview</span>
          </div>
        </motion.div>

        <div className="sticky top-20 z-30 -mx-6 px-6 py-4 mb-4 bg-white/70 dark:bg-[#0A0A0F]/70 backdrop-blur-lg border-y border-black/5 dark:border-white/5">
          <div className="flex flex-wrap gap-2">
            {NAV_SECTIONS.map((nav) => (
              <a key={nav.id} href={`#${nav.id}`} className="px-3 py-1.5 rounded-full text-xs font-medium text-black/60 dark:text-white/60 hover:bg-black/5 dark:hover:bg-white/5 hover:text-black dark:hover:text-white transition-colors">{nav.label}</a>
            ))}
          </div>
        </div>

        <ProjectDetailSection id="overview" title="Problem Statement">
          <p className="mb-6">{project.problemStatement}</p>
          <h3 className="text-lg font-semibold text-black dark:text-white mb-2">Business Objective</h3>
          <p>{project.businessObjective}</p>
        </ProjectDetailSection>

        <ProjectDetailSection id="data" title="Dataset & Data Cleaning">
          <p className="mb-6">{project.dataset}</p>
          <h3 className="text-lg font-semibold text-black dark:text-white mb-3">Cleaning Steps</h3>
          <InsightList items={project.dataCleaning} />
        </ProjectDetailSection>

        <ProjectDetailSection id="eda" title="Exploratory Data Analysis">
          <InsightList items={project.eda} />
        </ProjectDetailSection>

        <ProjectDetailSection id="sql-python" title="SQL & Python">
          <h3 className="text-lg font-semibold text-black dark:text-white mb-2">SQL</h3>
          <p className="mb-6 font-mono text-sm bg-black/5 dark:bg-white/5 p-4 rounded-xl">{project.sql}</p>
          <h3 className="text-lg font-semibold text-black dark:text-white mb-2">Python</h3>
          <p className="font-mono text-sm bg-black/5 dark:bg-white/5 p-4 rounded-xl">{project.python}</p>
        </ProjectDetailSection>

        <ProjectDetailSection id="dashboard" title="Power BI Dashboard">
          <p>{project.powerBI}</p>
        </ProjectDetailSection>

        <ProjectDetailSection id="insights" title="Business Insights & Recommendations">
          <h3 className="text-lg font-semibold text-black dark:text-white mb-3">Insights</h3>
          <InsightList items={project.businessInsights} />
          <h3 className="text-lg font-semibold text-black dark:text-white mb-3 mt-8">Recommendations</h3>
          <InsightList items={project.recommendations} />
        </ProjectDetailSection>

        <ProjectDetailSection id="future" title="Future Improvements">
          <InsightList items={project.futureImprovements} />
        </ProjectDetailSection>

        <div className="flex items-center justify-between pt-8 mt-8 border-t border-black/10 dark:border-white/10">
          {prevProject ? (
            <Link to={`/projects/${prevProject.slug}`} className="text-sm text-black/60 dark:text-white/60 hover:text-[#8B5CF6] transition-colors">← {prevProject.title}</Link>
          ) : <span />}
          {nextProject ? (
            <Link to={`/projects/${nextProject.slug}`} className="text-sm text-black/60 dark:text-white/60 hover:text-[#8B5CF6] transition-colors">{nextProject.title} →</Link>
          ) : <span />}
        </div>
      </div>
    </div>
  )
}

export default ProjectDetail
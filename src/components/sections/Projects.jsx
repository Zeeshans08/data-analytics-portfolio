import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { PROJECTS } from '../../data/projects'
import ProjectCard from '../projects/ProjectCard'
import ProjectFilters from '../projects/ProjectFilters'
import ProjectSearch from '../projects/ProjectSearch'

function Projects() {
  const [search, setSearch] = useState('')
  const [activeFilter, setActiveFilter] = useState('All')

  const domains = useMemo(() => {
    const unique = [...new Set(PROJECTS.map((p) => p.domain))]
    return ['All', ...unique]
  }, [])

  const filteredProjects = useMemo(() => {
    return PROJECTS.filter((project) => {
      const matchesFilter = activeFilter === 'All' || project.domain === activeFilter
      const matchesSearch =
        project.title.toLowerCase().includes(search.toLowerCase()) ||
        project.summary.toLowerCase().includes(search.toLowerCase()) ||
        project.tools.some((tool) => tool.toLowerCase().includes(search.toLowerCase()))
      return matchesFilter && matchesSearch
    })
  }, [search, activeFilter])

  return (
    <section id="projects" className="min-h-screen flex items-center px-6 py-24">
      <div className="max-w-6xl mx-auto w-full">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-12">
          <p className="text-sm font-semibold tracking-widest uppercase text-black/50 dark:text-white/50 mb-3">Projects</p>
          <h2 className="text-3xl md:text-4xl font-bold text-black dark:text-white">Featured Work</h2>
        </motion.div>

        <ProjectSearch value={search} onChange={setSearch} />
        <ProjectFilters domains={domains} activeFilter={activeFilter} onFilterChange={setActiveFilter} />

        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredProjects.length === 0 && (
          <p className="text-center text-black/50 dark:text-white/50 mt-12">No projects match your search.</p>
        )}
      </div>
    </section>
  )
}

export default Projects
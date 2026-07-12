import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'

function ProjectCard({ project }) {
  return (
    <motion.div layout initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.4 }}>
      <Link to={`/projects/${project.slug}`} className="group block rounded-2xl overflow-hidden bg-white/40 dark:bg-white/5 backdrop-blur-lg border border-black/10 dark:border-white/10 hover:border-[#8B5CF6]/50 transition-colors h-full">
        <div className="aspect-video bg-gradient-to-br from-[#6366F1]/20 via-[#8B5CF6]/20 to-[#EC4899]/20 flex items-center justify-center">
          <span className="text-black/30 dark:text-white/30 text-sm font-medium">{project.domain}</span>
        </div>
        <div className="p-6">
          <div className="flex items-start justify-between gap-2 mb-2">
            <h3 className="font-semibold text-black dark:text-white group-hover:text-[#8B5CF6] transition-colors">{project.title}</h3>
            <ArrowUpRight className="w-4 h-4 text-black/40 dark:text-white/40 group-hover:text-[#8B5CF6] group-hover:translate-x-1 group-hover:-translate-y-1 transition-all flex-shrink-0 mt-1" />
          </div>
          <p className="text-sm text-black/60 dark:text-white/60 mb-4 line-clamp-2">{project.summary}</p>
          <div className="flex flex-wrap gap-2">
            {project.tools.map((tool) => (
              <span key={tool} className="px-3 py-1 rounded-full text-xs font-medium bg-black/5 dark:bg-white/5 text-black/70 dark:text-white/70">{tool}</span>
            ))}
          </div>
        </div>
      </Link>
    </motion.div>
  )
}

export default ProjectCard
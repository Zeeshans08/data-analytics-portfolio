import { motion } from 'framer-motion'

function ProjectDetailSection({ id, title, children }) {
  return (
    <motion.div id={id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.5 }} className="scroll-mt-32 py-10 border-b border-black/5 dark:border-white/5 last:border-none">
      <h2 className="text-2xl font-bold text-black dark:text-white mb-4">{title}</h2>
      <div className="text-black/70 dark:text-white/70 leading-relaxed">{children}</div>
    </motion.div>
  )
}

export default ProjectDetailSection
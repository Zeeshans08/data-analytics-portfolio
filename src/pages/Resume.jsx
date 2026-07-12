import { motion } from 'framer-motion'
import { Download } from 'lucide-react'

function Resume() {
  return (
    <div className="min-h-screen pt-28 pb-20 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <p className="text-sm font-semibold tracking-widest uppercase text-black/50 dark:text-white/50 mb-3">Resume</p>
          <h1 className="text-4xl md:text-5xl font-bold text-black dark:text-white mb-8">My Resume</h1>
          <a href="/resume.pdf" download className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#6366F1] via-[#8B5CF6] to-[#EC4899] text-white font-semibold hover:scale-105 transition-transform mb-12">
            <Download className="w-4 h-4" /> Download PDF
          </a>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }} className="rounded-2xl overflow-hidden border border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5" style={{ height: '80vh' }}>
          <iframe src="/resume.pdf" title="Resume" className="w-full h-full" />
        </motion.div>
      </div>
    </div>
  )
}

export default Resume
import { motion } from 'framer-motion'
import { ArrowRight, Download } from 'lucide-react'
import StatCounter from '../ui/StatCounter'

function Hero() {
  return (
    <section id="home" className="min-h-screen flex flex-col items-center justify-center px-6 text-center relative overflow-hidden">
      <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }} className="text-sm font-semibold tracking-widest uppercase text-black/50 dark:text-white/50 mb-4">Data Analyst</motion.p>

      <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.2 }} className="text-5xl md:text-7xl font-bold text-black dark:text-white mb-6">
        Hi, I'm <span className="bg-gradient-to-r from-[#6366F1] via-[#8B5CF6] to-[#EC4899] bg-clip-text text-transparent">Zeeshan Shah</span>
      </motion.h1>

      <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.3 }} className="text-lg md:text-xl text-black/60 dark:text-white/60 max-w-2xl mb-10">
        Turning raw data into clear, actionable business decisions.
      </motion.p>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.4 }} className="flex flex-col sm:flex-row gap-4 mb-16">
        <a href="#projects" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#6366F1] via-[#8B5CF6] to-[#EC4899] text-white font-semibold hover:scale-105 transition-transform">
          View Projects <ArrowRight className="w-4 h-4" />
        </a>
        <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-black/10 dark:border-white/10 text-black dark:text-white font-semibold hover:bg-black/5 dark:hover:bg-white/5 transition-colors">
          Download Resume <Download className="w-4 h-4" />
        </a>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.5 }} className="flex gap-10 md:gap-16">
        <StatCounter value={4} label="Projects" />
        <StatCounter value={6} label="Tools" />
        <StatCounter value={3} label="Certifications" />
      </motion.div>
    </section>
  )
}

export default Hero
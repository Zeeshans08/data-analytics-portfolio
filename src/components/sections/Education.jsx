import { motion } from 'framer-motion'
import { EDUCATION } from '../../data/education'
import Timeline from '../ui/Timeline'

function Education() {
  return (
    <section id="education" className="min-h-screen flex items-center px-6 py-24">
      <div className="max-w-3xl mx-auto w-full">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-16">
          <p className="text-sm font-semibold tracking-widest uppercase text-black/50 dark:text-white/50 mb-3">Education</p>
          <h2 className="text-3xl md:text-4xl font-bold text-black dark:text-white">My Academic Journey</h2>
        </motion.div>

        <Timeline items={EDUCATION} />
      </div>
    </section>
  )
}

export default Education
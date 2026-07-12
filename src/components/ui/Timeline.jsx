import { motion } from 'framer-motion'

function Timeline({ items }) {
  return (
    <div className="relative pl-8 border-l-2 border-black/10 dark:border-white/10 space-y-12">
      {items.map((item, index) => (
        <motion.div key={index} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: index * 0.15 }} className="relative">
          <span className="absolute -left-[2.55rem] top-1 w-4 h-4 rounded-full bg-gradient-to-r from-[#6366F1] to-[#EC4899] border-4 border-white dark:border-[#0A0A0F]" />
          <p className="text-sm font-medium text-black/50 dark:text-white/50 mb-1">{item.period}</p>
          <h3 className="text-xl font-bold text-black dark:text-white mb-1">{item.degree}</h3>
          <p className="text-black/70 dark:text-white/70 font-medium mb-2">{item.institution}</p>
          <p className="text-black/60 dark:text-white/60 text-sm leading-relaxed">{item.description}</p>
        </motion.div>
      ))}
    </div>
  )
}

export default Timeline
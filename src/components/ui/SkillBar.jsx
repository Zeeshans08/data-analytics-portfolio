import { motion } from 'framer-motion'

function SkillBar({ name, level }) {
  return (
    <div>
      <div className="flex justify-between mb-2">
        <span className="text-sm font-medium text-black/80 dark:text-white/80">{name}</span>
        <span className="text-sm font-medium text-black/50 dark:text-white/50">{level}%</span>
      </div>
      <div className="w-full h-2 rounded-full bg-black/5 dark:bg-white/5 overflow-hidden">
        <motion.div initial={{ width: 0 }} whileInView={{ width: `${level}%` }} viewport={{ once: true }} transition={{ duration: 1, ease: 'easeOut' }} className="h-full rounded-full bg-gradient-to-r from-[#6366F1] via-[#8B5CF6] to-[#EC4899]" />
      </div>
    </div>
  )
}

export default SkillBar
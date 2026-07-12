import { motion } from 'framer-motion'
import { SKILLS } from '../../data/skills'
import SkillBar from '../ui/SkillBar'

function Skills() {
  return (
    <section id="skills" className="min-h-screen flex items-center px-6 py-24">
      <div className="max-w-4xl mx-auto w-full">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-16">
          <p className="text-sm font-semibold tracking-widest uppercase text-black/50 dark:text-white/50 mb-3">Skills</p>
          <h2 className="text-3xl md:text-4xl font-bold text-black dark:text-white">What I Work With</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-x-12 gap-y-10">
          {SKILLS.map((group, groupIndex) => (
            <motion.div key={group.category} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: groupIndex * 0.1 }} className="space-y-5">
              <h3 className="text-lg font-semibold text-black dark:text-white mb-4">{group.category}</h3>
              {group.items.map((skill) => (
                <SkillBar key={skill.name} name={skill.name} level={skill.level} />
              ))}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
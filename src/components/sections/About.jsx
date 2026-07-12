import { motion } from 'framer-motion'

const SOFT_SKILLS = ['Problem Solving', 'Data Storytelling', 'Attention to Detail', 'Business Thinking']

function About() {
  return (
    <section id="about" className="min-h-screen flex items-center px-6 py-24">
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="flex justify-center">
          <div className="w-64 h-64 rounded-3xl bg-white/40 dark:bg-white/5 backdrop-blur-lg border border-black/10 dark:border-white/10 flex items-center justify-center">
            <span className="text-6xl font-bold bg-gradient-to-r from-[#6366F1] via-[#8B5CF6] to-[#EC4899] bg-clip-text text-transparent">ZS</span>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
          <p className="text-sm font-semibold tracking-widest uppercase text-black/50 dark:text-white/50 mb-3">About Me</p>
          <h2 className="text-3xl md:text-4xl font-bold text-black dark:text-white mb-6">Who I Am</h2>
          <p className="text-black/70 dark:text-white/70 leading-relaxed mb-6">
            I'm Zeeshan, a final-year BSc IT student based in Mumbai with a strong interest in data analytics. I enjoy working with SQL, Python, and Power BI to turn messy, real-world data into clear insights that support better business decisions. I'm currently building end-to-end analytics projects — from data cleaning through dashboards and recommendations — while preparing for opportunities in analytics roles.
          </p>
          <div className="flex flex-wrap gap-2">
            {SOFT_SKILLS.map((skill) => (
              <span key={skill} className="px-4 py-2 rounded-full text-sm font-medium bg-black/5 dark:bg-white/5 text-black/70 dark:text-white/70 border border-black/10 dark:border-white/10">{skill}</span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default About
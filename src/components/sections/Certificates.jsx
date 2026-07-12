import { motion } from 'framer-motion'
import { Award, ExternalLink } from 'lucide-react'
import { CERTIFICATES } from '../../data/certificates'

function Certificates() {
  return (
    <section id="certificates" className="min-h-screen flex items-center px-6 py-24">
      <div className="max-w-5xl mx-auto w-full">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-16">
          <p className="text-sm font-semibold tracking-widest uppercase text-black/50 dark:text-white/50 mb-3">Certificates</p>
          <h2 className="text-3xl md:text-4xl font-bold text-black dark:text-white">Certifications</h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {CERTIFICATES.map((cert, index) => (
            <motion.a key={index} href={cert.verifyUrl} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: index * 0.1 }} className="p-6 rounded-2xl bg-white/40 dark:bg-white/5 backdrop-blur-lg border border-black/10 dark:border-white/10 hover:border-[#8B5CF6]/50 transition-colors group">
              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-[#6366F1] to-[#EC4899] flex items-center justify-center mb-4">
                <Award className="w-5 h-5 text-white" />
              </div>
              <h3 className="font-semibold text-black dark:text-white mb-1">{cert.title}</h3>
              <p className="text-sm text-black/60 dark:text-white/60 mb-1">{cert.issuer}</p>
              <p className="text-xs text-black/40 dark:text-white/40 mb-3">{cert.date}</p>
              <span className="inline-flex items-center gap-1 text-xs font-medium text-[#8B5CF6] opacity-0 group-hover:opacity-100 transition-opacity">
                View Certificate <ExternalLink className="w-3 h-3" />
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Certificates
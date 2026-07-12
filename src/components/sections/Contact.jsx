import { motion } from 'framer-motion'
import ContactForm from '../ui/ContactForm'

function Contact() {
  return (
    <section id="contact" className="min-h-screen flex items-center px-6 py-24">
      <div className="max-w-3xl mx-auto w-full">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-12">
          <p className="text-sm font-semibold tracking-widest uppercase text-black/50 dark:text-white/50 mb-3">Contact</p>
          <h2 className="text-3xl md:text-4xl font-bold text-black dark:text-white mb-4">Let's Work Together</h2>
          <p className="text-black/60 dark:text-white/60 max-w-xl mx-auto">Have an opportunity or just want to connect? Send me a message and I'll respond as soon as I can.</p>
        </motion.div>

        <ContactForm />
      </div>
    </section>
  )
}

export default Contact
import { motion, useScroll, useSpring } from 'framer-motion'

function ScrollProgressBar() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 })

  return (
    <motion.div style={{ scaleX }} className="fixed top-0 left-0 right-0 h-1 origin-left z-[60] bg-gradient-to-r from-[#6366F1] via-[#8B5CF6] to-[#EC4899]" />
  )
}

export default ScrollProgressBar
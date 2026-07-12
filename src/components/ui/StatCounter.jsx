import { useEffect, useRef } from 'react'
import { motion, useInView, useMotionValue, useSpring } from 'framer-motion'

function StatCounter({ value, label }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })
  const motionValue = useMotionValue(0)
  const springValue = useSpring(motionValue, { damping: 30, stiffness: 100 })

  useEffect(() => {
    if (isInView) {
      motionValue.set(value)
    }
  }, [isInView, value, motionValue])

  useEffect(() => {
    return springValue.on('change', (latest) => {
      if (ref.current) {
        ref.current.textContent = Math.floor(latest).toString()
      }
    })
  }, [springValue])

  return (
    <div className="text-center">
      <div className="flex items-center justify-center gap-1">
        <span ref={ref} className="text-4xl md:text-5xl font-bold text-black dark:text-white">0</span>
        <span className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-[#6366F1] via-[#8B5CF6] to-[#EC4899] bg-clip-text text-transparent">+</span>
      </div>
      <p className="text-sm text-black/50 dark:text-white/50 mt-2 uppercase tracking-wide">{label}</p>
    </div>
  )
}

export default StatCounter
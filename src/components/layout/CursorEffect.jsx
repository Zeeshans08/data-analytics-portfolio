import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

function CursorEffect() {
  const [isTouchDevice, setIsTouchDevice] = useState(true)
  const [isHovering, setIsHovering] = useState(false)

  const cursorX = useMotionValue(-100)
  const cursorY = useMotionValue(-100)
  const springX = useSpring(cursorX, { stiffness: 300, damping: 30 })
  const springY = useSpring(cursorY, { stiffness: 300, damping: 30 })

  useEffect(() => {
    const hasTouch = window.matchMedia('(pointer: coarse)').matches
    setIsTouchDevice(hasTouch)
    if (hasTouch) return

    const moveCursor = (e) => {
      cursorX.set(e.clientX - 16)
      cursorY.set(e.clientY - 16)
    }

    const handleMouseOver = (e) => {
      const isInteractive = e.target.closest('a, button, [role="button"]')
      setIsHovering(Boolean(isInteractive))
    }

    window.addEventListener('mousemove', moveCursor)
    window.addEventListener('mouseover', handleMouseOver)

    return () => {
      window.removeEventListener('mousemove', moveCursor)
      window.removeEventListener('mouseover', handleMouseOver)
    }
  }, [cursorX, cursorY])

  if (isTouchDevice) return null

  return (
    <motion.div style={{ translateX: springX, translateY: springY }} className="fixed top-0 left-0 w-8 h-8 rounded-full pointer-events-none z-[70] mix-blend-difference bg-white" animate={{ scale: isHovering ? 1.8 : 1 }} transition={{ duration: 0.2 }} />
  )
}

export default CursorEffect
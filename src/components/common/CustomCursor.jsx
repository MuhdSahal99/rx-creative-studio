import { useEffect } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export default function CustomCursor() {
    const mouseX = useMotionValue(-100)
    const mouseY = useMotionValue(-100)

    // Spring config for "smoothness"
    const springConfig = { damping: 25, stiffness: 700 }
    const cursorXSpring = useSpring(mouseX, springConfig)
    const cursorYSpring = useSpring(mouseY, springConfig)

    useEffect(() => {
        const moveCursor = (e) => {
            mouseX.set(e.clientX - 16)
            mouseY.set(e.clientY - 16)
        }
        window.addEventListener('mousemove', moveCursor)
        return () => window.removeEventListener('mousemove', moveCursor)
    }, [])

    return (
        <motion.div
            className="fixed top-0 left-0 w-8 h-8 rounded-full bg-brandPurple/30 border border-brandPurple pointer-events-none z-[999] backdrop-blur-sm"
            style={{
                translateX: cursorXSpring,
                translateY: cursorYSpring,
            }}
        />
    )
}

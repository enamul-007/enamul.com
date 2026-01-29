'use client'

import { useEffect, useRef } from 'react'

export default function CustomCursor() {
  const cursorRef = useRef(null)
  const trailRefs = useRef([])
  const mousePosition = useRef({ x: 0, y: 0 })
  const cursorPosition = useRef({ x: 0, y: 0 })
  const trailPositions = useRef([])

  useEffect(() => {
    // Initialize trail positions
    for (let i = 0; i < 8; i++) {
      trailPositions.current.push({ x: 0, y: 0 })
    }

    const handleMouseMove = (e) => {
      mousePosition.current = { x: e.clientX, y: e.clientY }
    }

    const animate = () => {
      // Smooth cursor movement with easing
      cursorPosition.current.x += (mousePosition.current.x - cursorPosition.current.x) * 0.15
      cursorPosition.current.y += (mousePosition.current.y - cursorPosition.current.y) * 0.15

      if (cursorRef.current) {
        cursorRef.current.style.left = `${cursorPosition.current.x}px`
        cursorRef.current.style.top = `${cursorPosition.current.y}px`
      }

      // Update trail with delay
      for (let i = trailPositions.current.length - 1; i > 0; i--) {
        trailPositions.current[i].x += (trailPositions.current[i - 1].x - trailPositions.current[i].x) * 0.3
        trailPositions.current[i].y += (trailPositions.current[i - 1].y - trailPositions.current[i].y) * 0.3

        if (trailRefs.current[i]) {
          trailRefs.current[i].style.left = `${trailPositions.current[i].x}px`
          trailRefs.current[i].style.top = `${trailPositions.current[i].y}px`
        }
      }

      trailPositions.current[0] = { ...cursorPosition.current }

      requestAnimationFrame(animate)
    }

    window.addEventListener('mousemove', handleMouseMove)
    animate()

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
    }
  }, [])

  return (
    <>
      <div ref={cursorRef} className="custom-cursor" />
      {[...Array(8)].map((_, i) => (
        <div
          key={i}
          ref={(el) => (trailRefs.current[i] = el)}
          className="custom-cursor-trail"
          style={{ 
            opacity: 1 - i * 0.12,
            transform: 'translate(-50%, -50%)'
          }}
        />
      ))}
    </>
  )
}

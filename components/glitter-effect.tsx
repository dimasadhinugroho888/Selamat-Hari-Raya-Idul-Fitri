'use client'

import { useEffect, useRef } from 'react'

export default function GlitterEffect() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    interface Glitter {
      x: number
      y: number
      size: number
      duration: number
      startTime: number
      opacity: number
    }

    const glitters: Glitter[] = []

    // Create glitter particles around the center
    const centerX = canvas.width / 2
    const centerY = canvas.height / 2

    for (let i = 0; i < 60; i++) {
      const angle = Math.random() * Math.PI * 2
      const distance = Math.random() * 200 + 50
      const x = centerX + Math.cos(angle) * distance
      const y = centerY + Math.sin(angle) * distance

      glitters.push({
        x,
        y,
        size: Math.random() * 3 + 1,
        duration: Math.random() * 1000 + 800,
        startTime: Date.now() + Math.random() * 200,
        opacity: Math.random() * 0.7 + 0.3
      })
    }

    let animationFrameId: number

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      const now = Date.now()

      glitters.forEach(glitter => {
        const elapsed = now - glitter.startTime
        if (elapsed < 0) return

        const progress = Math.min(elapsed / glitter.duration, 1)
        const easeProgress = progress < 0.5
          ? 2 * progress * progress
          : -1 + (4 - 2 * progress) * progress

        // Fade in then fade out
        let opacity = glitter.opacity
        if (progress < 0.3) {
          opacity *= progress / 0.3
        } else if (progress > 0.7) {
          opacity *= (1 - progress) / 0.3
        }

        // Move upward
        const moveDistance = easeProgress * 100
        const x = glitter.x
        const y = glitter.y - moveDistance

        // Draw glitter
        ctx.fillStyle = `rgba(251, 191, 36, ${opacity})`
        ctx.beginPath()
        ctx.arc(x, y, glitter.size, 0, Math.PI * 2)
        ctx.fill()

        // Draw shimmer effect
        ctx.strokeStyle = `rgba(255, 255, 255, ${opacity * 0.6})`
        ctx.lineWidth = 0.5
        ctx.beginPath()
        ctx.arc(x, y, glitter.size * 1.5, 0, Math.PI * 2)
        ctx.stroke()
      })

      if (glitters.some(g => Date.now() - g.startTime < g.duration)) {
        animationFrameId = requestAnimationFrame(animate)
      }
    }

    animate()

    return () => {
      cancelAnimationFrame(animationFrameId)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none"
      style={{ display: 'block' }}
    />
  )
}

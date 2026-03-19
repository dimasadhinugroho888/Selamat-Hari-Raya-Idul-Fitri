'use client'

import { useEffect, useRef } from 'react'

export default function StarryBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // Set canvas size
    const setSize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    setSize()

    // Draw stars
    const stars: Array<{ x: number; y: number; radius: number; opacity: number; twinkle: number }> = []
    const starCount = Math.min(200, Math.max(120, (canvas.width * canvas.height) / 10000))

    for (let i = 0; i < starCount; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 1.5,
        opacity: Math.random() * 0.5 + 0.3,
        twinkle: Math.random() * Math.PI * 2
      })
    }

    // Draw lantern lights
    const lanterns = [
      { x: canvas.width * 0.1, y: canvas.height * 0.25, size: 40 },
      { x: canvas.width * 0.85, y: canvas.height * 0.15, size: 50 },
      { x: canvas.width * 0.45, y: canvas.height * 0.1, size: 60 },
      { x: canvas.width * 0.25, y: canvas.height * 0.75, size: 35 },
      { x: canvas.width * 0.75, y: canvas.height * 0.85, size: 45 }
    ]

    let animationFrameId: number
    let time = 0

    const animate = () => {
      time += 0.01
      
      // Update canvas size if needed (for responsiveness)
      if (canvas.width !== window.innerWidth || canvas.height !== window.innerHeight) {
        setSize()
      }

      // Background gradient - deep night sky
      const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height)
      gradient.addColorStop(0, '#020410')
      gradient.addColorStop(0.5, '#050a24')
      gradient.addColorStop(1, '#0a0e27')
      ctx.fillStyle = gradient
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      // 1. Draw Crescent Moon with Glow
      const moonX = canvas.width * 0.82
      const moonY = canvas.height * 0.22
      const moonRadius = 35
      const moonPulse = Math.sin(time * 0.5) * 0.1 + 1 // Subtly pulse the glow

      // Moon Glow (Soft Outer Glow)
      const moonGlow = ctx.createRadialGradient(moonX, moonY, 0, moonX, moonY, moonRadius * 4.5)
      moonGlow.addColorStop(0, `rgba(254, 243, 199, ${0.12 * moonPulse})`)
      moonGlow.addColorStop(0.4, `rgba(254, 243, 199, ${0.05 * moonPulse})`)
      moonGlow.addColorStop(1, 'rgba(254, 243, 199, 0)')
      ctx.fillStyle = moonGlow
      ctx.beginPath()
      ctx.arc(moonX, moonY, moonRadius * 4.5, 0, Math.PI * 2)
      ctx.fill()

      // Moon Shape (Better Crescent Path)
      ctx.save()
      ctx.fillStyle = '#FEF3C7'
      ctx.beginPath()
      // Outer arc
      ctx.arc(moonX, moonY, moonRadius, 0.2 * Math.PI, 1.8 * Math.PI, true)
      // Inner arc (creates the crescent effect)
      ctx.arc(moonX - (moonRadius * 0.35), moonY - (moonRadius * 0.1), moonRadius * 0.95, 1.7 * Math.PI, 0.3 * Math.PI, false)
      ctx.closePath()
      ctx.fill()
      ctx.restore()

      // 2. Draw stars with twinkling effect
      stars.forEach(star => {
        star.twinkle += 0.02
        const twinkleAmount = Math.sin(star.twinkle) * 0.4 + 0.6
        ctx.fillStyle = `rgba(255, 255, 255, ${star.opacity * twinkleAmount})`
        ctx.beginPath()
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2)
        ctx.fill()
      })

      // 3. Draw lanterns with glow effect
      lanterns.forEach((lantern, index) => {
        const pulse = Math.sin(time * 1.5 + index) * 0.15 + 0.85
        
        // Glow
        const glowGradient = ctx.createRadialGradient(lantern.x, lantern.y, 0, lantern.x, lantern.y, lantern.size * 2.5)
        glowGradient.addColorStop(0, `rgba(251, 191, 36, ${0.25 * pulse})`)
        glowGradient.addColorStop(1, 'rgba(251, 191, 36, 0)')
        ctx.fillStyle = glowGradient
        ctx.beginPath()
        ctx.arc(lantern.x, lantern.y, lantern.size * 2.5, 0, Math.PI * 2)
        ctx.fill()

        // Lantern body (simplified architectural shape)
        ctx.fillStyle = `rgba(251, 191, 36, ${0.7 * pulse})`
        ctx.beginPath()
        ctx.moveTo(lantern.x - lantern.size/3, lantern.y - lantern.size/2)
        ctx.lineTo(lantern.x + lantern.size/3, lantern.y - lantern.size/2)
        ctx.lineTo(lantern.x + lantern.size/2, lantern.y)
        ctx.lineTo(lantern.x + lantern.size/3, lantern.y + lantern.size/2)
        ctx.lineTo(lantern.x - lantern.size/3, lantern.y + lantern.size/2)
        ctx.lineTo(lantern.x - lantern.size/2, lantern.y)
        ctx.closePath()
        ctx.fill()

        // Lantern highlight
        ctx.fillStyle = `rgba(255, 255, 255, ${0.3 * pulse})`
        ctx.beginPath()
        ctx.arc(lantern.x - lantern.size / 4, lantern.y - lantern.size / 4, lantern.size / 6, 0, Math.PI * 2)
        ctx.fill()
      })

      animationFrameId = requestAnimationFrame(animate)
    }

    animate()

    // Handle resize
    const handleResize = () => {
      setSize()
    }

    window.addEventListener('resize', handleResize)

    return () => {
      cancelAnimationFrame(animationFrameId)
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full"
      style={{ display: 'block' }}
    />
  )
}

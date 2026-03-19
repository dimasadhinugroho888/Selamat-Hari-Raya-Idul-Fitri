'use client'

import React, { useState, useEffect, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import Envelope from '@/components/envelope'
import Letter from '@/components/letter'
import StarryBackground from '@/components/starry-background'
import GlitterEffect from '@/components/glitter-effect'

function HomeContent() {
  const [isOpen, setIsOpen] = useState(false)
  const [showGlitter, setShowGlitter] = useState(false)
  const searchParams = useSearchParams()
  
  const to = searchParams.get('to') || 'Sahabat'
  const from = searchParams.get('from') || 'Keluarga Bahagia'

  useEffect(() => {
    setShowGlitter(true)
    const timer = setTimeout(() => setShowGlitter(false), 3000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <main className="relative min-h-screen overflow-hidden">
      <StarryBackground />
      {showGlitter && <GlitterEffect />}

      <div className="relative z-10 flex items-center justify-center min-h-screen">
        <div className="text-center px-4">
          {/* Header */}
          <div className="mb-12 md:mb-16">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-secondary mb-2"
                style={{ fontFamily: 'Georgia, serif' }}>
              Untukmu, {to}
            </h1>
            <div className="h-1 w-24 mx-auto bg-gradient-to-r from-primary to-secondary rounded-full"></div>
          </div>

          {/* Envelope or Letter */}
          <div className="flex items-center justify-center">
            {!isOpen ? (
              <Envelope onClick={() => setIsOpen(true)} to={to} />
            ) : (
              <Letter onClose={() => setIsOpen(false)} to={to} from={from} />
            )}
          </div>
        </div>
      </div>
    </main>
  )
}

export default function Home() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-background flex items-center justify-center text-secondary">Memuat keajaiban...</div>}>
      <HomeContent />
    </Suspense>
  )
}

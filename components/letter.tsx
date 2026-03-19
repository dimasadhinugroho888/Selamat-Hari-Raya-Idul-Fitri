'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'

interface LetterProps {
  onClose: () => void
  to?: string
  from?: string
}

const PremiumMosque = () => (
  <svg viewBox="0 0 200 120" className="w-48 h-auto opacity-80 decoration-primary">
    {/* Main Dome */}
    <path d="M60 100 Q100 20 140 100" fill="none" stroke="currentColor" strokeWidth="2" />
    <path d="M70 100 Q100 40 130 100" fill="currentColor" fillOpacity="0.1" />
    <circle cx="100" cy="20" r="3" fill="currentColor" />
    <path d="M100 5 L100 15 M95 10 L105 10" stroke="currentColor" strokeWidth="1" />
    
    {/* Minarets */}
    <rect x="40" y="50" width="8" height="50" fill="none" stroke="currentColor" strokeWidth="1.5" />
    <path d="M38 50 L50 50 L44 40 Z" fill="currentColor" />
    
    <rect x="152" y="50" width="8" height="50" fill="none" stroke="currentColor" strokeWidth="1.5" />
    <path d="M150 50 L162 50 L156 40 Z" fill="currentColor" />
    
    {/* Base/Arch */}
    <rect x="30" y="100" width="140" height="2" fill="currentColor" />
    <path d="M85 100 Q100 70 115 100" fill="none" stroke="currentColor" strokeWidth="1.5" />
    <path d="M75 100 Q75 85 85 85 L115 85 Q125 85 125 100" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" />
  </svg>
)

export default function Letter({ onClose, to, from }: LetterProps) {
  const [scrolled, setScrolled] = useState(false)

  const letterContent = [
    `Assalamu'alaikum Wr. Wb.`,
    "",
    `Untuk ${to},`,
    "",
    "Dengan segala kerendahan hati, di hari yang fitri ini kami sekeluarga mengucapkan:",
    "",
    "Selamat Hari Raya Idul Fitri 1447 H",
    "",
    "Mohon maaf lahir dan batin atas segala khilaf dan salah.",
    "",
    "Taqabbalallahu minna wa minkum",
    "(Semoga Allah menerima amal ibadah kami dan kalian)",
    "",
    "Salam hangat,",
    from || "Keluarga Bahagia"
  ]

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      transition={{ duration: 0.5 }}
      className="relative w-full max-w-2xl px-4"
    >
      {/* Letter container */}
      <div className="relative bg-secondary rounded-lg shadow-2xl overflow-hidden border border-primary/10">
        {/* Paper texture background */}
        <div 
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `
              repeating-linear-gradient(
                90deg,
                transparent,
                transparent 2px,
                rgba(0, 0, 0, 0.05) 2px,
                rgba(0, 0, 0, 0.05) 4px
              )
            `
          }}
        ></div>

        {/* Vignette effect */}
        <div className="absolute inset-0 shadow-inset pointer-events-none" 
             style={{
               boxShadow: 'inset 0 0 80px rgba(0, 0, 0, 0.1)'
             }}></div>

        {/* Letter content */}
        <div className="relative z-10 p-8 md:p-12 max-h-[70vh] overflow-y-auto"
             onScroll={() => setScrolled(true)}>
          
          {/* Top decorative border */}
          <div className="mb-8 flex items-center gap-3 justify-center opacity-60">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent to-primary"></div>
            <span className="text-primary text-xl">☪</span>
            <div className="flex-1 h-px bg-gradient-to-l from-transparent to-primary"></div>
          </div>

          {/* Letter text */}
          <div className="text-center space-y-3 text-primary">
            {letterContent.map((line, index) => (
              <motion.p
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08 }}
                className={`
                  ${line === '' ? 'h-2' : ''}
                  ${index === 0 ? 'text-lg font-semibold' : ''}
                  ${index === 2 ? 'text-xl font-serif italic mb-4' : ''}
                  ${index === 6 ? 'text-2xl md:text-3xl font-bold my-6 bg-clip-text text-transparent bg-gradient-to-b from-primary to-primary/80' : ''}
                  ${index === 14 ? 'text-lg font-bold mt-2' : ''}
                  leading-relaxed tracking-wide
                `}
                style={{ fontFamily: (index === 0 || index === 2) ? 'Georgia, serif' : 'inherit' }}
              >
                {line}
              </motion.p>
            ))}
          </div>

          {/* Mosque illustration */}
          <motion.div 
            className="mt-12 mb-4 flex justify-center text-primary"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2 }}
          >
            <PremiumMosque />
          </motion.div>

          {/* Bottom decorative border */}
          <div className="mt-8 flex items-center gap-3 justify-center opacity-40">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent to-primary"></div>
            <span className="text-primary text-sm">✦ ✦ ✦</span>
            <div className="flex-1 h-px bg-gradient-to-l from-transparent to-primary"></div>
          </div>
        </div>

        {/* Close button */}
        <motion.button
          whileHover={{ scale: 1.1, rotate: 90 }}
          whileTap={{ scale: 0.9 }}
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-8 h-8 rounded-full bg-primary/10 hover:bg-primary/20 flex items-center justify-center text-primary transition-all duration-300"
          title="Tutup surat"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </motion.button>
      </div>

      {/* Scroll indicator */}
      {!scrolled && (
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-center mt-6 text-secondary/60 text-xs tracking-widest uppercase"
        >
          Gulir untuk membaca
        </motion.div>
      )}
    </motion.div>
  )
}

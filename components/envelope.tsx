'use client'

import React from 'react'
import { motion } from 'framer-motion'

interface EnvelopeProps {
  onClick: () => void
  to?: string
}

const WaxSeal = () => (
  <svg viewBox="0 0 100 100" className="w-16 h-16 drop-shadow-xl">
    {/* Outer wax body with irregular edges */}
    <path 
      d="M50 5 C75 5 95 25 95 50 C95 75 75 95 50 95 C25 95 5 75 5 50 C5 25 25 5 50 5 Z" 
      fill="#D97706" 
      className="filter drop-shadow-md"
    />
    <path 
      d="M50 8 C72 8 92 28 92 50 C92 72 72 92 50 92 C28 92 8 72 8 50 C8 28 28 8 50 8 Z" 
      fill="#B45309"
    />
    {/* Inner circle for the seal stamp */}
    <circle cx="50" cy="50" r="35" fill="#D97706" stroke="#92400E" strokeWidth="1" />
    
    {/* Crescent Moon & Star Stamp */}
    <path 
      d="M62 40 C58 35 50 35 45 40 C40 45 40 55 45 60 C50 65 58 65 62 60 C58 62 50 62 48 50 C50 38 58 38 62 40 Z" 
      fill="#FEF3C7" 
    />
    <path d="M40 45 L42 42 L45 42 L43 40 L44 37 L41 39 L38 37 L39 40 L37 42 L40 42 Z" fill="#FEF3C7" />
  </svg>
)

export default function Envelope({ onClick, to }: EnvelopeProps) {
  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="relative w-80 h-56 md:w-96 md:h-64 cursor-pointer perspective"
      onClick={onClick}
    >
      {/* Envelope body */}
      <motion.div
        whileHover={{ scale: 1.05, y: -10 }}
        whileTap={{ scale: 0.98 }}
        transition={{ duration: 0.3 }}
        className="relative w-full h-full"
      >
        {/* Envelope shadow */}
        <div className="absolute inset-0 rounded-lg shadow-2xl" style={{
          boxShadow: '0 20px 60px rgba(0, 0, 0, 0.6), 0 0 40px rgba(16, 185, 129, 0.2)'
        }}></div>

        {/* Main envelope */}
        <div className="absolute inset-0 bg-primary rounded-lg overflow-hidden border border-white/10">
          {/* Subtle pattern background */}
          <div className="absolute inset-0 opacity-10" style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
            backgroundSize: '24px 24px'
          }}></div>

          {/* Recipient label */}
          <div className="absolute bottom-8 left-0 right-0 flex flex-col items-center">
            <span className="text-secondary/50 text-[10px] uppercase tracking-widest mb-1">Kepada:</span>
            <span className="text-secondary font-serif italic text-lg opacity-90">{to}</span>
            <div className="h-px w-24 bg-gradient-to-r from-transparent via-secondary/30 to-transparent mt-1"></div>
          </div>

          {/* Left flap fold */}
          <div className="absolute top-0 left-0 w-1/2 h-1/2 border-r-[1px] border-b-[1px] border-white/5 bg-gradient-to-br from-white/5 to-transparent"></div>
          
          {/* Right flap fold */}
          <div className="absolute top-0 right-0 w-1/2 h-1/2 border-l-[1px] border-b-[1px] border-white/5 bg-gradient-to-bl from-white/5 to-transparent"></div>
        </div>

        {/* Front flap (closure) */}
        <motion.div
          initial={{ rotateX: 0 }}
          className="absolute inset-0 bg-primary/95 rounded-lg origin-top z-20 shadow-lg border-t border-white/20"
          style={{
            transformStyle: 'preserve-3d',
            clipPath: 'polygon(0 0, 100% 0, 50% 50%)'
          }}
        >
          {/* Flap edge highlight */}
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-white/10 to-transparent"></div>
        </motion.div>

        {/* Seal decoration - placed "above" the closure point */}
        <div className="absolute top-[40%] left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-30">
          <motion.div
            whileHover={{ rotate: 5, scale: 1.1 }}
          >
            <WaxSeal />
          </motion.div>
        </div>

        {/* Click indicator */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute -bottom-12 left-1/2 transform -translate-x-1/2 text-secondary/60 text-sm font-medium whitespace-nowrap"
        >
          Klik untuk membuka surat dari {to === 'Sahabat' ? 'seseorang' : 'kami'}
        </motion.div>
      </motion.div>
    </motion.div>
  )
}

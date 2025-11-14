'use client'

import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import anime from 'animejs'

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null)
  const visualRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Animate floating elements in the visual area
    if (visualRef.current) {
      const circles = visualRef.current.querySelectorAll('.floating-circle')
      circles.forEach((circle, i) => {
        anime({
          targets: circle,
          translateY: () => anime.random(-50, 50),
          translateX: () => anime.random(-50, 50),
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.7, 0.3],
          duration: anime.random(3000, 5000),
          delay: anime.random(0, 1000),
          easing: 'easeInOutSine',
          loop: true,
        })
      })

      // Animate connecting lines
      const lines = visualRef.current.querySelectorAll('.connection-line')
      lines.forEach((line) => {
        anime({
          targets: line,
          strokeDashoffset: [0, 100],
          duration: 2000,
          easing: 'linear',
          loop: true,
        })
      })
    }
  }, [])

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-screen flex items-center overflow-hidden bg-dark-navy"
    >
      {/* Premium Background */}
      <div className="absolute inset-0 z-0">
        {/* Base Gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-dark-navy via-dark-navy to-blue-950" />
        
        {/* Animated Gradient Orbs */}
        <div className="absolute top-1/4 left-0 w-[600px] h-[600px] bg-gradient-to-r from-warm-yellow/15 via-yellow-500/15 to-orange-500/15 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-0 w-[700px] h-[700px] bg-gradient-to-r from-blue-500/15 via-cyan-500/15 to-teal-500/15 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1.5s' }} />
        
        {/* Grid Pattern */}
        <div className="absolute inset-0 opacity-[0.02]" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 0h100v100H0z' fill='none'/%3E%3Cpath d='M0 0l100 100M100 0L0 100' stroke='%23fff' stroke-width='1'/%3E%3C/svg%3E")`,
        }} />
      </div>

      {/* Content Container - Split Layout */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center min-h-[70vh] sm:min-h-[80vh]">
          
          {/* Left Side - Content */}
          <div className="flex flex-col justify-center space-y-8">
            {/* Premium Badge */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="inline-flex items-center gap-3 px-5 py-2.5 bg-white/10 backdrop-blur-xl rounded-full border border-white/20 shadow-lg w-fit">
                <div className="w-2 h-2 bg-warm-yellow rounded-full animate-pulse" />
                <span className="text-xs font-bold text-white uppercase tracking-wider">
                  Enterprise LLM Platform
                </span>
                <div className="w-2 h-2 bg-warm-yellow rounded-full animate-pulse" />
              </div>
            </motion.div>

            {/* Main Headline */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="space-y-4"
            >
              <h1
                className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight"
                style={{ fontFamily: 'Poppins, sans-serif' }}
              >
                Build Your Own{' '}
                <span className="relative inline-block">
                  <span className="relative z-10 bg-gradient-to-r from-warm-yellow via-yellow-300 to-warm-yellow bg-clip-text text-transparent animate-gradient">
                    Enterprise LLM
                  </span>
                  <motion.span
                    initial={{ width: 0 }}
                    animate={{ width: '100%' }}
                    transition={{ duration: 1, delay: 1 }}
                    className="absolute bottom-2 left-0 h-3 bg-warm-yellow/30 -z-0 rounded-lg blur-sm"
                  />
                </span>
              </h1>
              
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.8 }}
                className="flex items-center gap-4 text-2xl sm:text-3xl md:text-4xl font-bold"
                style={{ fontFamily: 'Poppins, sans-serif' }}
              >
                <span className="text-white">Privately.</span>
                <span className="w-2 h-2 bg-warm-yellow rounded-full" />
                <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  Securely.
                </span>
              </motion.div>
            </motion.div>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="text-lg sm:text-xl md:text-2xl text-gray-300 font-medium leading-relaxed max-w-2xl"
            >
              Hunu.ai gives your organization a{' '}
              <span className="text-warm-yellow font-semibold">secure platform</span> to train a private LLM on internal data —{' '}
              <span className="text-cyan-400 font-semibold">fully owned by you</span>.
            </motion.p>
            
            {/* Premium CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="flex flex-col sm:flex-row gap-4 pt-4"
            >
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => scrollToSection('contact')}
                className="group relative px-8 py-4 rounded-xl text-base font-bold text-dark-navy bg-gradient-to-r from-warm-yellow via-yellow-400 to-warm-yellow shadow-2xl shadow-warm-yellow/50 overflow-hidden w-full sm:w-auto"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                <span className="relative z-10 flex items-center justify-center gap-2">
                  Request Demo
                  <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </span>
                <div className="absolute -inset-1 bg-gradient-to-r from-warm-yellow to-yellow-400 rounded-xl blur opacity-50 group-hover:opacity-75 transition-opacity -z-10" />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => scrollToSection('how-it-works')}
                className="group relative px-8 py-4 rounded-xl text-base font-bold text-white border-2 border-white/30 bg-white/5 backdrop-blur-xl shadow-2xl overflow-hidden w-full sm:w-auto hover:border-white/50 transition-all"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                <span className="relative z-10 flex items-center justify-center gap-2">
                  Start Building
                  <svg className="w-5 h-5 group-hover:rotate-90 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </span>
              </motion.button>
            </motion.div>

            {/* Trust Stats - Horizontal Layout */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.9 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-8 border-t border-white/10"
            >
              {[
                { label: 'Clients', value: '500+' },
                { label: 'Uptime', value: '99.99%' },
                { label: 'Privacy', value: '100%' },
                { label: 'Savings', value: '90%' },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 1 + index * 0.1 }}
                  whileHover={{ scale: 1.05, y: -3 }}
                  className="text-center"
                >
                  <div className="text-2xl sm:text-3xl font-bold text-warm-yellow mb-1" style={{ fontFamily: 'Poppins, sans-serif' }}>
                    {stat.value}
                  </div>
                  <div className="text-xs sm:text-sm text-gray-400 font-medium">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Right Side - Premium Visual */}
          <motion.div
            ref={visualRef}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="relative h-full min-h-[400px] sm:min-h-[500px] lg:min-h-[600px] flex items-center justify-center order-first lg:order-last"
          >
            {/* Main Visual Container */}
            <div className="relative w-full h-full max-w-2xl mx-auto">
              {/* Glassmorphism Container */}
              <div className="absolute inset-0 bg-white/5 backdrop-blur-2xl rounded-2xl sm:rounded-3xl border border-white/10 shadow-2xl" />
              
              {/* Animated Neural Network Visualization */}
              <svg className="relative w-full h-full p-8 sm:p-12" viewBox="0 0 400 400" preserveAspectRatio="xMidYMid meet">
                {/* Connection Lines */}
                <g className="connection-lines">
                  <line
                    x1="100"
                    y1="100"
                    x2="200"
                    y2="150"
                    stroke="#FACC15"
                    strokeWidth="2"
                    opacity="0.3"
                    strokeDasharray="8,4"
                    className="connection-line"
                  />
                  <line
                    x1="200"
                    y1="150"
                    x2="300"
                    y2="100"
                    stroke="#FACC15"
                    strokeWidth="2"
                    opacity="0.3"
                    strokeDasharray="8,4"
                    className="connection-line"
                  />
                  <line
                    x1="100"
                    y1="200"
                    x2="200"
                    y2="250"
                    stroke="#FACC15"
                    strokeWidth="2"
                    opacity="0.3"
                    strokeDasharray="8,4"
                    className="connection-line"
                  />
                  <line
                    x1="200"
                    y1="250"
                    x2="300"
                    y2="200"
                    stroke="#FACC15"
                    strokeWidth="2"
                    opacity="0.3"
                    strokeDasharray="8,4"
                    className="connection-line"
                  />
                  <line
                    x1="200"
                    y1="150"
                    x2="200"
                    y2="250"
                    stroke="#FACC15"
                    strokeWidth="2"
                    opacity="0.3"
                    strokeDasharray="8,4"
                    className="connection-line"
                  />
                </g>

                {/* Floating Circles/Nodes */}
                <g>
                  <g className="floating-circle">
                    <circle cx="100" cy="100" r="20" fill="#FACC15" opacity="0.8" />
                    <circle cx="100" cy="100" r="30" fill="#FACC15" opacity="0.2" />
                    <circle cx="100" cy="100" r="45" fill="#FACC15" opacity="0.1" />
                  </g>
                  <g className="floating-circle">
                    <circle cx="200" cy="150" r="25" fill="#60A5FA" opacity="0.8" />
                    <circle cx="200" cy="150" r="35" fill="#60A5FA" opacity="0.2" />
                    <circle cx="200" cy="150" r="50" fill="#60A5FA" opacity="0.1" />
                  </g>
                  <g className="floating-circle">
                    <circle cx="300" cy="100" r="20" fill="#FACC15" opacity="0.8" />
                    <circle cx="300" cy="100" r="30" fill="#FACC15" opacity="0.2" />
                    <circle cx="300" cy="100" r="45" fill="#FACC15" opacity="0.1" />
                  </g>
                  <g className="floating-circle">
                    <circle cx="100" cy="200" r="20" fill="#34D399" opacity="0.8" />
                    <circle cx="100" cy="200" r="30" fill="#34D399" opacity="0.2" />
                    <circle cx="100" cy="200" r="45" fill="#34D399" opacity="0.1" />
                  </g>
                  <g className="floating-circle">
                    <circle cx="200" cy="250" r="25" fill="#FACC15" opacity="0.8" />
                    <circle cx="200" cy="250" r="35" fill="#FACC15" opacity="0.2" />
                    <circle cx="200" cy="250" r="50" fill="#FACC15" opacity="0.1" />
                  </g>
                  <g className="floating-circle">
                    <circle cx="300" cy="200" r="20" fill="#A78BFA" opacity="0.8" />
                    <circle cx="300" cy="200" r="30" fill="#A78BFA" opacity="0.2" />
                    <circle cx="300" cy="200" r="45" fill="#A78BFA" opacity="0.1" />
                  </g>
                </g>

                {/* Center Hub */}
                <g>
                  <circle cx="200" cy="200" r="40" fill="url(#centerGradient)" opacity="0.9" />
                  <circle cx="200" cy="200" r="55" fill="url(#centerGradient)" opacity="0.3" />
                  <circle cx="200" cy="200" r="75" fill="url(#centerGradient)" opacity="0.1" />
                  <defs>
                    <radialGradient id="centerGradient">
                      <stop offset="0%" stopColor="#FACC15" />
                      <stop offset="100%" stopColor="#60A5FA" />
                    </radialGradient>
                  </defs>
                </g>
              </svg>

              {/* Floating Decorative Elements */}
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-gradient-to-br from-warm-yellow/20 to-transparent rounded-full blur-2xl" />
              <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-gradient-to-br from-blue-500/20 to-transparent rounded-full blur-2xl" />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Premium Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-2 cursor-pointer"
          onClick={() => scrollToSection('how-it-works')}
        >
          <span className="text-xs text-gray-400 font-medium uppercase tracking-wider">
            Scroll
          </span>
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-2 backdrop-blur-sm bg-white/5">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              className="w-1.5 h-3 bg-warm-yellow rounded-full"
            />
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}

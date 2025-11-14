'use client'

import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import anime from 'animejs'

const components = [
  {
    name: 'Enterprise Data Sources',
    description: 'CRM, ERP, SharePoint, Databases',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4" />
      </svg>
    ),
    gradient: 'from-blue-500 to-cyan-500',
    bgGradient: 'from-blue-500/10 to-cyan-500/10',
  },
  {
    name: 'GPU Servers',
    description: 'LLM Training & Inference',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    gradient: 'from-purple-500 to-pink-500',
    bgGradient: 'from-purple-500/10 to-pink-500/10',
  },
  {
    name: 'Vector DB',
    description: 'FAISS / Weaviate',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
      </svg>
    ),
    gradient: 'from-emerald-500 to-teal-500',
    bgGradient: 'from-emerald-500/10 to-teal-500/10',
  },
  {
    name: 'API Gateway',
    description: 'REST API Layer',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
    gradient: 'from-amber-500 to-orange-500',
    bgGradient: 'from-amber-500/10 to-orange-500/10',
  },
  {
    name: 'User Applications',
    description: 'Web, Mobile, Desktop',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    gradient: 'from-indigo-500 to-blue-500',
    bgGradient: 'from-indigo-500/10 to-blue-500/10',
  },
]

export default function Architecture() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const arrowRefs = useRef<(SVGPathElement | null)[]>([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Animate cards
            const cards = entry.target.querySelectorAll('.arch-card')
            anime({
              targets: cards,
              translateY: [50, 0],
              opacity: [0, 1],
              scale: [0.9, 1],
              duration: 1000,
              easing: 'easeOutExpo',
              delay: anime.stagger(150),
            })

            // Animate flow arrows
            arrowRefs.current.forEach((arrow, index) => {
              if (arrow) {
                const pathLength = arrow.getTotalLength()
                arrow.style.strokeDasharray = `${pathLength}`
                arrow.style.strokeDashoffset = `${pathLength}`
                
                anime({
                  targets: arrow,
                  strokeDashoffset: [pathLength, 0],
                  duration: 1500,
                  easing: 'easeInOutSine',
                  delay: 800 + index * 200,
                })
              }
            })
          }
        })
      },
      { threshold: 0.2 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current)
      }
    }
  }, [])

  return (
    <section
      id="architecture"
      ref={sectionRef}
      className="relative py-24 bg-gradient-to-b from-white via-gray-50/50 to-white overflow-hidden"
    >
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Premium Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-block mb-6"
          >
            <span className="px-6 py-2 bg-warm-yellow/10 text-warm-yellow rounded-full text-sm font-semibold uppercase tracking-wider border border-warm-yellow/20">
              Architecture
            </span>
          </motion.div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-dark-navy mb-6 leading-tight" style={{ fontFamily: 'Poppins, sans-serif' }}>
            Self-Hosted <span className="text-warm-yellow">Infrastructure</span>
          </h2>
          <p className="text-xl md:text-2xl text-dark-gray/80 max-w-3xl mx-auto leading-relaxed font-medium">
            Complete LLM training and inference stack, fully under your control
          </p>
        </motion.div>

        {/* Premium Architecture Diagram */}
        <div className="relative max-w-7xl mx-auto">
          {/* Secure Cloud Container */}
          <div className="relative">
            {/* Glow Effect */}
            <div className="absolute -inset-1 bg-gradient-to-r from-warm-yellow/20 via-blue-500/20 to-purple-500/20 rounded-3xl blur-2xl opacity-50" />
            
            {/* Main Container */}
            <div className="relative bg-white/80 backdrop-blur-xl rounded-3xl p-8 md:p-12 lg:p-16 shadow-2xl border border-gray-200/50">
              {/* Security Badge */}
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                whileInView={{ scale: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="absolute -top-5 left-1/2 transform -translate-x-1/2 z-20"
              >
                <div className="bg-gradient-to-r from-warm-yellow to-yellow-400 px-6 py-2.5 rounded-full shadow-lg">
                  <div className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-dark-navy" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                    </svg>
                    <span className="text-dark-navy font-bold text-sm">Secure Cloud Infrastructure</span>
                  </div>
                </div>
              </motion.div>

              {/* Components with Flow */}
              <div className="mt-12">
                {/* Desktop Flow Layout */}
                <div className="hidden lg:block">
                  <div className="flex items-center justify-between gap-4">
                    {components.map((component, index) => (
                      <div key={index} className="flex-1 flex flex-col items-center">
                        {/* Component Card */}
                        <motion.div
                          className="arch-card opacity-0 w-full"
                          whileHover={{ y: -8, scale: 1.05 }}
                          transition={{ duration: 0.3 }}
                        >
                          <div className={`relative bg-gradient-to-br ${component.bgGradient} rounded-2xl p-6 border border-gray-200/50 shadow-lg hover:shadow-xl transition-all duration-300 group`}>
                            {/* Icon Container */}
                            <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br ${component.gradient} rounded-xl text-white mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                              {component.icon}
                            </div>
                            
                            {/* Content */}
                            <h3 className="text-lg font-bold text-dark-navy mb-2" style={{ fontFamily: 'Poppins, sans-serif' }}>
                              {component.name}
                            </h3>
                            <p className="text-sm text-dark-gray/70 font-medium leading-relaxed">
                              {component.description}
                            </p>

                            {/* Hover Glow */}
                            <div className={`absolute inset-0 bg-gradient-to-br ${component.gradient} opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity duration-300`} />
                          </div>
                        </motion.div>

                        {/* Arrow (except last) */}
                        {index < components.length - 1 && (
                          <div className="flex-1 flex items-center justify-center px-2 mt-6">
                            <svg className="w-full h-12" viewBox="0 0 100 50" preserveAspectRatio="none">
                              <defs>
                                <linearGradient id={`arrowGradient${index}`} x1="0%" y1="0%" x2="100%" y2="0%">
                                  <stop offset="0%" stopColor="#FACC15" stopOpacity="0" />
                                  <stop offset="50%" stopColor="#FACC15" stopOpacity="1" />
                                  <stop offset="100%" stopColor="#FACC15" stopOpacity="0" />
                                </linearGradient>
                                <marker
                                  id={`arrowhead${index}`}
                                  markerWidth="10"
                                  markerHeight="10"
                                  refX="9"
                                  refY="3"
                                  orient="auto"
                                >
                                  <polygon points="0 0, 10 3, 0 6" fill="#FACC15" />
                                </marker>
                              </defs>
                              <path
                                ref={(el) => {
                                  if (el) arrowRefs.current[index] = el
                                }}
                                d="M 10 25 Q 30 25 40 20 T 60 25 T 80 25 T 90 25"
                                stroke={`url(#arrowGradient${index})`}
                                strokeWidth="3"
                                fill="none"
                                strokeLinecap="round"
                                markerEnd={`url(#arrowhead${index})`}
                              />
                            </svg>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Mobile/Tablet Stack Layout */}
                <div className="lg:hidden space-y-6">
                  {components.map((component, index) => (
                    <div key={index} className="flex items-center gap-4">
                      {/* Component Card */}
                      <motion.div
                        className="arch-card opacity-0 flex-1"
                        whileHover={{ x: 5 }}
                        transition={{ duration: 0.3 }}
                      >
                        <div className={`bg-gradient-to-br ${component.bgGradient} rounded-2xl p-6 border border-gray-200/50 shadow-lg`}>
                          <div className="flex items-center gap-4">
                            <div className={`flex-shrink-0 w-14 h-14 bg-gradient-to-br ${component.gradient} rounded-xl text-white flex items-center justify-center shadow-lg`}>
                              {component.icon}
                            </div>
                            <div className="flex-1">
                              <h3 className="text-base font-bold text-dark-navy mb-1" style={{ fontFamily: 'Poppins, sans-serif' }}>
                                {component.name}
                              </h3>
                              <p className="text-sm text-dark-gray/70 font-medium">
                                {component.description}
                              </p>
                            </div>
                          </div>
                        </div>
                      </motion.div>

                      {/* Arrow (except last) */}
                      {index < components.length - 1 && (
                        <div className="flex-shrink-0">
                          <svg className="w-6 h-12" viewBox="0 0 20 40">
                            <defs>
                              <marker
                                id={`mobileArrow${index}`}
                                markerWidth="8"
                                markerHeight="8"
                                refX="7"
                                refY="2"
                                orient="auto"
                              >
                                <polygon points="0 0, 8 2, 0 4" fill="#FACC15" />
                              </marker>
                            </defs>
                            <line
                              x1="10"
                              y1="5"
                              x2="10"
                              y2="35"
                              stroke="#FACC15"
                              strokeWidth="2"
                              markerEnd={`url(#mobileArrow${index})`}
                            />
                          </svg>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center gap-2 px-6 py-3 bg-gray-100 rounded-full">
            <svg className="w-5 h-5 text-warm-yellow" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span className="text-dark-gray font-medium">Fully self-hosted • Complete data ownership • Enterprise-grade security</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

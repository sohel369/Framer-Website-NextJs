'use client'

import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import anime from 'animejs'

const steps = [
  {
    id: 'query',
    title: 'User Query',
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
      </svg>
    ),
    description: 'User submits query',
  },
  {
    id: 'tokenization',
    title: 'Tokenization',
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
      </svg>
    ),
    description: 'Text broken into tokens',
  },
  {
    id: 'embeddings',
    title: 'Embeddings',
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4" />
      </svg>
    ),
    description: 'Converted to vectors',
  },
  {
    id: 'retrieval',
    title: 'Context Retrieval',
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
    description: 'Relevant context found',
  },
  {
    id: 'llm',
    title: 'LLM Response',
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
    description: 'LLM generates answer',
  },
  {
    id: 'output',
    title: 'Output to Application',
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
    description: 'Delivered to user',
  },
]

export default function HowItWorks() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const flowRef = useRef<SVGPathElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Animate flow path
            if (flowRef.current) {
              const pathLength = flowRef.current.getTotalLength()
              flowRef.current.style.strokeDasharray = `${pathLength}`
              flowRef.current.style.strokeDashoffset = `${pathLength}`
              
              anime({
                targets: flowRef.current,
                strokeDashoffset: [pathLength, 0],
                duration: 2000,
                easing: 'easeInOutSine',
                delay: 500,
              })
            }

            // Animate steps
            const stepCards = entry.target.querySelectorAll('.step-card')
            anime({
              targets: stepCards,
              translateY: [50, 0],
              opacity: [0, 1],
              duration: 800,
              easing: 'easeOutExpo',
              delay: anime.stagger(200),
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
      id="how-it-works"
      ref={sectionRef}
      className="py-20 bg-white"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-dark-navy mb-4" style={{ fontFamily: 'Poppins, sans-serif' }}>
            How It <span className="text-warm-yellow">Works</span>
          </h2>
          <p className="text-xl text-dark-gray max-w-2xl mx-auto font-medium">
            RAG-augmented workflow for enterprise LLM deployment
          </p>
        </motion.div>

        {/* Animated Flow Diagram */}
        <div className="relative max-w-6xl mx-auto mb-16">
          {/* Flow Arrow SVG */}
          <svg className="w-full h-32 hidden md:block" viewBox="0 0 1200 100" preserveAspectRatio="none">
            <path
              ref={flowRef}
              d="M 50 50 Q 200 50 350 50 T 650 50 T 950 50 T 1150 50"
              stroke="#FACC15"
              strokeWidth="4"
              fill="none"
              strokeLinecap="round"
            />
            <defs>
              <marker
                id="arrowhead"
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
              d="M 50 50 Q 200 50 350 50 T 650 50 T 950 50 T 1150 50"
              stroke="#FACC15"
              strokeWidth="4"
              fill="none"
              strokeLinecap="round"
              markerEnd="url(#arrowhead)"
            />
          </svg>

          {/* Steps Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 mt-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.id}
                className="step-card opacity-0"
                whileHover={{ y: -10, scale: 1.05 }}
                transition={{ duration: 0.3 }}
              >
                <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow border border-gray-100 text-center h-full">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-warm-yellow to-yellow-400 rounded-xl text-dark-navy mb-4 mx-auto">
                    {step.icon}
                  </div>
                  <h3 className="text-lg font-bold text-dark-navy mb-2" style={{ fontFamily: 'Poppins, sans-serif' }}>
                    {step.title}
                  </h3>
                  <p className="text-sm text-dark-gray font-medium">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}


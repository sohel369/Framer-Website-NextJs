'use client'

import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import anime from 'animejs'

const painSolutions = [
  {
    pain: 'Power Outages',
    painIcon: '⚡',
    painDescription: 'Unexpected blackouts disrupt your daily life',
    solution: 'Automatic backup power kicks in within seconds',
    solutionIcon: '🔌',
  },
  {
    pain: 'Spoiled Food',
    painIcon: '🍽️',
    painDescription: 'Refrigerators and freezers lose power, food goes bad',
    solution: 'Keep appliances running, protect your groceries',
    solutionIcon: '❄️',
  },
  {
    pain: 'Storm Risks',
    painIcon: '🏠',
    painDescription: 'Severe weather causes extended outages, dark homes, no security systems, medical equipment fails',
    solution: 'Maintain lighting, security, and critical medical devices during storms',
    solutionIcon: '🛡️',
  },
  {
    pain: 'Work Disruption',
    painIcon: '💼',
    painDescription: 'Home offices lose internet and power',
    solution: 'Stay connected and productive during outages',
    solutionIcon: '📡',
  },
]

export default function PainSolution() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cards = entry.target.querySelectorAll('.pain-solution-card')
            anime({
              targets: cards,
              translateY: [50, 0],
              opacity: [0, 1],
              duration: 800,
              easing: 'easeOutExpo',
              delay: anime.stagger(100),
            })
          }
        })
      },
      { threshold: 0.1 }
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
      id="solutions"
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
            From <span className="text-red-600">Pain</span> to{' '}
            <span className="text-warm-yellow">Solution</span>
          </h2>
          <p className="text-xl text-dark-gray max-w-2xl mx-auto font-medium">
            We understand your challenges and provide reliable generator solutions
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {painSolutions.map((item, index) => (
            <motion.div
              key={index}
              className="pain-solution-card opacity-0"
              whileHover={{ scale: 1.02, y: -5 }}
              transition={{ duration: 0.3 }}
            >
              <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow border border-gray-100">
                {/* Pain Point */}
                <div className="mb-6 pb-6 border-b-2 border-red-100">
                  <div className="flex items-start gap-4">
                    <div className="text-4xl">{item.painIcon}</div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-red-600 mb-2" style={{ fontFamily: 'Poppins, sans-serif' }}>{item.pain}</h3>
                      <p className="text-dark-gray font-medium">{item.painDescription}</p>
                    </div>
                  </div>
                </div>

                {/* Solution */}
                <div className="flex items-start gap-4">
                  <div className="text-4xl">{item.solutionIcon}</div>
                  <div className="flex-1">
                    <h4 className="text-xl font-bold text-warm-yellow mb-2" style={{ fontFamily: 'Poppins, sans-serif' }}>Our Solution</h4>
                    <p className="text-dark-gray font-medium">{item.solution}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}


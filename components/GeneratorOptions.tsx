'use client'

import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import anime from 'animejs'

const generators = [
  {
    name: 'Whole-House Generator',
    description: 'Complete home backup power solution',
    features: ['Automatic transfer switch', 'Natural gas or propane', 'Powers entire home', 'Quiet operation'],
    image: 'https://images.unsplash.com/photo-1621905251918-48416bd8575a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    price: 'Starting at $8,000',
  },
  {
    name: 'Automatic Standby',
    description: 'Seamless power transition during outages',
    features: ['Auto-start capability', '24/7 monitoring', 'Low maintenance', 'Weather-resistant'],
    image: 'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    price: 'Starting at $5,000',
  },
  {
    name: 'Portable Units',
    description: 'Flexible power for essential needs',
    features: ['Easy to move', 'Multiple outlets', 'Fuel efficient', 'Budget-friendly'],
    image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    price: 'Starting at $800',
  },
]

export default function GeneratorOptions() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cards = entry.target.querySelectorAll('.generator-card')
            anime({
              targets: cards,
              translateY: [100, 0],
              opacity: [0, 1],
              rotateY: [15, 0],
              duration: 1000,
              easing: 'easeOutExpo',
              delay: anime.stagger(200),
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

  const scrollToContact = () => {
    const element = document.getElementById('contact')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section
      id="generators"
      ref={sectionRef}
      className="py-20 bg-dark-navy"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4" style={{ fontFamily: 'Poppins, sans-serif' }}>
            Generator <span className="text-warm-yellow">Options</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto font-medium">
            Find the perfect backup power solution for your home
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {generators.map((generator, index) => (
            <motion.div
              key={index}
              className="generator-card opacity-0"
              whileHover={{ scale: 1.05, rotateY: 5 }}
              transition={{ duration: 0.3 }}
            >
              <div className="bg-white rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-shadow h-full flex flex-col">
                {/* Image */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={generator.image}
                    alt={generator.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-navy/80 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-2xl font-bold text-white mb-1" style={{ fontFamily: 'Poppins, sans-serif' }}>{generator.name}</h3>
                    <p className="text-warm-yellow font-semibold">{generator.price}</p>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col">
                  <p className="text-dark-gray mb-4 font-medium">{generator.description}</p>
                  <ul className="space-y-2 mb-6 flex-1">
                    {generator.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-dark-gray">
                        <svg className="w-5 h-5 text-warm-yellow flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={scrollToContact}
                    className="w-full bg-warm-yellow text-dark-navy py-3 rounded-lg font-bold hover:bg-yellow-400 transition-colors"
                  >
                    Request Quote
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}


'use client'

import { motion } from 'framer-motion'
import anime from 'animejs'
import { useEffect, useRef } from 'react'

export default function CTASection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (buttonRef.current) {
              anime({
                targets: buttonRef.current,
                scale: [0.8, 1],
                opacity: [0, 1],
                duration: 800,
                easing: 'easeOutElastic(1, .8)',
              })
            }
          }
        })
      },
      { threshold: 0.3 }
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
      ref={sectionRef}
      className="py-20 bg-warm-yellow relative overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-dark-navy mb-6" style={{ fontFamily: 'Poppins, sans-serif' }}>
            Get Reliable Backup Power
            <br />
            <span className="text-white">For Your Home</span>
          </h2>
          <p className="text-xl md:text-2xl text-dark-navy/80 mb-10 max-w-2xl mx-auto font-medium">
            Don't wait for the next power outage. Get your free quote today and protect what matters most.
          </p>
          <motion.button
            ref={buttonRef}
            whileHover={{ scale: 1.1, boxShadow: '0 20px 40px rgba(10, 26, 47, 0.3)' }}
            whileTap={{ scale: 0.95 }}
            onClick={scrollToContact}
            className="bg-dark-navy text-white px-10 py-5 rounded-full text-xl font-bold hover:bg-dark-gray transition-colors shadow-2xl"
          >
            Request Free Estimate
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}


'use client'

import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import anime from 'animejs'

export default function LeadForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    generatorType: '',
  })
  const [focusedField, setFocusedField] = useState<string | null>(null)
  const formRef = useRef<HTMLFormElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const inputs = entry.target.querySelectorAll('.form-input')
            anime({
              targets: inputs,
              translateY: [30, 0],
              opacity: [0, 1],
              duration: 600,
              easing: 'easeOutExpo',
              delay: anime.stagger(100),
            })
          }
        })
      },
      { threshold: 0.2 }
    )

    if (formRef.current) {
      observer.observe(formRef.current)
    }

    return () => {
      if (formRef.current) {
        observer.unobserve(formRef.current)
      }
    }
  }, [])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission here
    console.log('Form submitted:', formData)
    alert('Thank you! We will contact you shortly.')
  }

  const handleFocus = (fieldName: string) => {
    setFocusedField(fieldName)
  }

  const handleBlur = () => {
    setFocusedField(null)
  }

  return (
    <section
      id="contact"
      className="py-20 bg-white"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-dark-navy mb-4" style={{ fontFamily: 'Poppins, sans-serif' }}>
            Request a <span className="text-warm-yellow">Demo</span>
          </h2>
          <p className="text-xl text-dark-gray max-w-2xl mx-auto font-medium">
            Fill out the form below and our team will contact you within 24 hours
          </p>
        </motion.div>

        <div className="max-w-2xl mx-auto">
          <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
            {/* Name */}
            <motion.div
              className="form-input opacity-0"
              whileHover={{ scale: 1.01 }}
            >
              <label htmlFor="name" className="block text-dark-navy font-semibold mb-2">
                Full Name *
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                onFocus={() => handleFocus('name')}
                onBlur={handleBlur}
                required
                className={`w-full px-4 py-3 rounded-lg border-2 transition-all duration-300 focus:outline-none ${
                  focusedField === 'name'
                    ? 'border-warm-yellow shadow-lg shadow-warm-yellow/20 scale-105'
                    : 'border-gray-300 focus:border-warm-yellow'
                }`}
                placeholder="John Doe"
              />
            </motion.div>

            {/* Email */}
            <motion.div
              className="form-input opacity-0"
              whileHover={{ scale: 1.01 }}
            >
              <label htmlFor="email" className="block text-dark-navy font-semibold mb-2">
                Email Address *
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                onFocus={() => handleFocus('email')}
                onBlur={handleBlur}
                required
                className={`w-full px-4 py-3 rounded-lg border-2 transition-all duration-300 focus:outline-none ${
                  focusedField === 'email'
                    ? 'border-warm-yellow shadow-lg shadow-warm-yellow/20 scale-105'
                    : 'border-gray-300 focus:border-warm-yellow'
                }`}
                placeholder="john@example.com"
              />
            </motion.div>

            {/* Phone */}
            <motion.div
              className="form-input opacity-0"
              whileHover={{ scale: 1.01 }}
            >
              <label htmlFor="phone" className="block text-dark-navy font-semibold mb-2">
                Phone Number *
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                onFocus={() => handleFocus('phone')}
                onBlur={handleBlur}
                required
                className={`w-full px-4 py-3 rounded-lg border-2 transition-all duration-300 focus:outline-none ${
                  focusedField === 'phone'
                    ? 'border-warm-yellow shadow-lg shadow-warm-yellow/20 scale-105'
                    : 'border-gray-300 focus:border-warm-yellow'
                }`}
                placeholder="(555) 123-4567"
              />
            </motion.div>

            {/* Address */}
            <motion.div
              className="form-input opacity-0"
              whileHover={{ scale: 1.01 }}
            >
              <label htmlFor="address" className="block text-dark-navy font-semibold mb-2">
                Home Address *
              </label>
              <input
                type="text"
                id="address"
                name="address"
                value={formData.address}
                onChange={handleChange}
                onFocus={() => handleFocus('address')}
                onBlur={handleBlur}
                required
                className={`w-full px-4 py-3 rounded-lg border-2 transition-all duration-300 focus:outline-none ${
                  focusedField === 'address'
                    ? 'border-warm-yellow shadow-lg shadow-warm-yellow/20 scale-105'
                    : 'border-gray-300 focus:border-warm-yellow'
                }`}
                placeholder="123 Main St, City, State ZIP"
              />
            </motion.div>

            {/* Use Case */}
            <motion.div
              className="form-input opacity-0"
              whileHover={{ scale: 1.01 }}
            >
              <label htmlFor="useCase" className="block text-dark-navy font-semibold mb-2">
                Primary Use Case *
              </label>
              <select
                id="useCase"
                name="generatorType"
                value={formData.generatorType}
                onChange={handleChange}
                onFocus={() => handleFocus('generatorType')}
                onBlur={handleBlur}
                required
                className={`w-full px-4 py-3 rounded-lg border-2 transition-all duration-300 focus:outline-none ${
                  focusedField === 'generatorType'
                    ? 'border-warm-yellow shadow-lg shadow-warm-yellow/20 scale-105'
                    : 'border-gray-300 focus:border-warm-yellow'
                }`}
              >
                <option value="">Select a use case</option>
                <option value="knowledge-base">Internal Knowledge Base</option>
                <option value="finance">AI Copilot for Finance</option>
                <option value="legal">Legal Document Drafting</option>
                <option value="engineering">Engineering Q&A</option>
                <option value="retail">Retail Operations</option>
                <option value="other">Other</option>
              </select>
            </motion.div>

            {/* Submit Button */}
            <motion.button
              type="submit"
              whileHover={{ scale: 1.05, boxShadow: '0 10px 30px rgba(250, 204, 21, 0.4)' }}
              whileTap={{ scale: 0.95 }}
              className="w-full bg-warm-yellow text-dark-navy py-4 rounded-lg text-lg font-bold hover:bg-yellow-400 transition-colors shadow-lg"
            >
              Submit Request
            </motion.button>
          </form>
        </div>
      </div>
    </section>
  )
}


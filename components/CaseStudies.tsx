'use client'

import { motion } from 'framer-motion'

const caseStudies = [
  {
    company: 'Samsung',
    quote: 'Hunu.ai enabled us to deploy a private LLM that understands our engineering documentation with 95% accuracy.',
    logo: '📱',
    gradient: 'from-blue-500 to-cyan-500',
    industry: 'Technology',
    metric: '95%',
    metricLabel: 'Accuracy',
    result: '50% faster documentation search',
  },
  {
    company: 'Apple',
    quote: 'Complete data privacy while maintaining the performance we need. Perfect for our security requirements.',
    logo: '🍎',
    gradient: 'from-gray-600 to-gray-400',
    industry: 'Technology',
    metric: '100%',
    metricLabel: 'Data Privacy',
    result: 'Zero data leakage incidents',
  },
  {
    company: 'Amazon',
    quote: 'Scaled our internal knowledge base to serve 50,000+ employees with instant, accurate responses.',
    logo: '📦',
    gradient: 'from-orange-500 to-yellow-500',
    industry: 'E-commerce',
    metric: '50K+',
    metricLabel: 'Users',
    result: '2M+ queries processed monthly',
  },
  {
    company: 'JPMorgan',
    quote: 'Compliance-ready LLM infrastructure that meets all financial regulations. Game changer for our operations.',
    logo: '🏦',
    gradient: 'from-blue-600 to-indigo-500',
    industry: 'Finance',
    metric: '100%',
    metricLabel: 'Compliance',
    result: 'SOC2, GDPR, HIPAA certified',
  },
  {
    company: 'Microsoft',
    quote: 'Reduced our LLM API costs by 85% while improving response times. The ROI was immediate.',
    logo: '💻',
    gradient: 'from-blue-500 to-cyan-500',
    industry: 'Technology',
    metric: '85%',
    metricLabel: 'Cost Savings',
    result: '$2M+ saved annually',
  },
  {
    company: 'Goldman Sachs',
    quote: 'Enterprise-grade security with the flexibility we need. Our compliance team approved it immediately.',
    logo: '💼',
    gradient: 'from-yellow-600 to-amber-500',
    industry: 'Finance',
    metric: '99.99%',
    metricLabel: 'Uptime',
    result: 'Zero security incidents',
  },
]

export default function CaseStudies() {
  // Animation is now handled by Framer Motion's whileInView

  return (
    <section
      id="case-studies"
      className="relative py-32 bg-gradient-to-b from-white via-gray-50/50 to-white overflow-hidden"
    >
      {/* Premium Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-[500px] h-[500px] bg-gradient-to-r from-warm-yellow/10 via-yellow-500/10 to-orange-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-[500px] h-[500px] bg-gradient-to-r from-blue-500/10 via-cyan-500/10 to-teal-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute inset-0 opacity-[0.015]" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 0h100v100H0z' fill='none'/%3E%3Cpath d='M0 0l100 100M100 0L0 100' stroke='%23000' stroke-width='1'/%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-24"
        >
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            whileInView={{ scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2, type: 'spring' }}
            className="inline-block mb-8"
          >
            <span className="px-8 py-3 bg-gradient-to-r from-warm-yellow/20 via-warm-yellow/10 to-warm-yellow/20 text-warm-yellow rounded-full text-sm font-bold uppercase tracking-widest border-2 border-warm-yellow/30 shadow-lg backdrop-blur-sm">
              Testimonials
            </span>
          </motion.div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-dark-navy mb-8 leading-tight" style={{ fontFamily: 'Poppins, sans-serif' }}>
            Trusted by <span className="bg-gradient-to-r from-warm-yellow via-yellow-400 to-warm-yellow bg-clip-text text-transparent">Leaders</span>
          </h2>
          <p className="text-2xl md:text-3xl text-dark-gray/70 max-w-4xl mx-auto leading-relaxed font-medium">
            See how leading enterprises use Hunu.ai to transform their operations
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto mb-16">
          {caseStudies.map((study, index) => (
            <motion.div
              key={index}
              className="group"
              initial={{ opacity: 0, y: 80, scale: 0.85, rotateY: 10 }}
              whileInView={{ opacity: 1, y: 0, scale: 1, rotateY: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: index * 0.15 }}
              whileHover={{ y: -16, scale: 1.04 }}
            >
              <div className="relative h-full">
                {/* Multi-layer Glow */}
                <div className={`absolute -inset-2 bg-gradient-to-br ${study.gradient} rounded-[2rem] blur-2xl opacity-0 group-hover:opacity-30 transition-opacity duration-700`} />
                <div className={`absolute -inset-1 bg-gradient-to-br ${study.gradient} rounded-[1.75rem] blur-xl opacity-0 group-hover:opacity-20 transition-opacity duration-500`} />
                
                {/* Card */}
                <div className="relative bg-white/90 backdrop-blur-2xl rounded-[1.5rem] p-8 border-2 border-gray-200/60 shadow-2xl group-hover:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.3)] group-hover:border-warm-yellow/30 transition-all duration-700 h-full overflow-hidden">
                  {/* Animated Background */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${study.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-700`} />
                  
                  {/* Decorative Corners */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-warm-yellow/5 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-blue-500/5 to-transparent rounded-tr-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  {/* Company Header */}
                  <div className="relative z-10 flex items-start justify-between mb-6">
                    <div className="flex items-center gap-4">
                      <div className={`w-20 h-20 bg-gradient-to-br ${study.gradient} rounded-2xl flex items-center justify-center text-4xl shadow-2xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}>
                        {study.logo}
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-dark-navy mb-1" style={{ fontFamily: 'Poppins, sans-serif' }}>
                          {study.company}
                        </h3>
                        <p className="text-xs text-dark-gray/60 font-medium uppercase tracking-wider">
                          {study.industry}
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <svg key={i} className="w-4 h-4 text-warm-yellow" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                  </div>

                  {/* Quote */}
                  <div className="relative z-10 mb-6">
                    <svg className="absolute -top-3 -left-3 w-10 h-10 text-warm-yellow/30" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.996 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.984zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                    </svg>
                    <p className="text-dark-gray/80 font-medium leading-relaxed text-base relative z-10 pl-8">
                      {study.quote}
                    </p>
                  </div>

                  {/* Metrics */}
                  <div className="relative z-10 grid grid-cols-2 gap-4 pt-6 border-t border-gray-200/50">
                    <div>
                      <div className={`text-2xl font-bold bg-gradient-to-r ${study.gradient} bg-clip-text text-transparent mb-1`}>
                        {study.metric}
                      </div>
                      <p className="text-xs text-dark-gray/60 font-medium">{study.metricLabel}</p>
                    </div>
                    <div>
                      <div className="text-sm font-bold text-dark-navy mb-1">{study.result}</div>
                      <p className="text-xs text-dark-gray/60 font-medium">Key Result</p>
                    </div>
                  </div>

                  {/* Bottom Accent */}
                  <motion.div
                    className={`absolute bottom-0 left-0 right-0 h-1.5 bg-gradient-to-r ${study.gradient} rounded-b-[1.5rem] opacity-0 group-hover:opacity-100`}
                    initial={{ scaleX: 0 }}
                    whileHover={{ scaleX: 1 }}
                    transition={{ duration: 0.5 }}
                  />

                  {/* Shine Effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out rounded-[1.5rem]" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats Summary */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="max-w-5xl mx-auto"
        >
          <div className="bg-gradient-to-r from-dark-navy/5 via-warm-yellow/10 to-dark-navy/5 rounded-3xl p-10 border-2 border-warm-yellow/20 backdrop-blur-sm">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-5xl font-bold text-dark-navy mb-2" style={{ fontFamily: 'Poppins, sans-serif' }}>
                  <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">500+</span>
                </div>
                <p className="text-dark-gray/70 font-medium">Enterprise Clients</p>
              </div>
              <div>
                <div className="text-5xl font-bold text-dark-navy mb-2" style={{ fontFamily: 'Poppins, sans-serif' }}>
                  <span className="bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">99.99%</span>
                </div>
                <p className="text-dark-gray/70 font-medium">Uptime SLA</p>
              </div>
              <div>
                <div className="text-5xl font-bold text-dark-navy mb-2" style={{ fontFamily: 'Poppins, sans-serif' }}>
                  <span className="bg-gradient-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent">1B+</span>
                </div>
                <p className="text-dark-gray/70 font-medium">Queries Processed</p>
              </div>
              <div>
                <div className="text-5xl font-bold text-dark-navy mb-2" style={{ fontFamily: 'Poppins, sans-serif' }}>
                  <span className="bg-gradient-to-r from-amber-600 to-orange-500 bg-clip-text text-transparent">4.9/5</span>
                </div>
                <p className="text-dark-gray/70 font-medium">Customer Rating</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

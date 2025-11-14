'use client'

import { motion } from 'framer-motion'

const benefits = [
  {
    title: 'Data Privacy & Full Control',
    description: 'Your data never leaves your infrastructure. Complete ownership and control.',
    details: 'On-premise deployment, air-gapped options, zero data leakage',
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
      </svg>
    ),
    gradient: 'from-blue-600 via-cyan-500 to-teal-400',
    bgGradient: 'from-blue-500/10 via-cyan-500/10 to-teal-500/10',
    metric: '100%',
    metricLabel: 'Data Ownership',
  },
  {
    title: 'Compliance & Governance',
    description: 'GDPR, HIPAA, SOC2 compliant. Meet regulatory requirements effortlessly.',
    details: 'Automated compliance reports, audit trails, data residency controls',
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    gradient: 'from-emerald-600 via-green-500 to-lime-400',
    bgGradient: 'from-emerald-500/10 via-green-500/10 to-lime-500/10',
    metric: '50+',
    metricLabel: 'Compliance Standards',
  },
  {
    title: 'Accuracy on Domain Knowledge',
    description: 'Trained on your specific data for superior accuracy in your domain.',
    details: 'Fine-tuning on proprietary data, RAG for context, continuous learning',
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    gradient: 'from-purple-600 via-pink-500 to-rose-400',
    bgGradient: 'from-purple-500/10 via-pink-500/10 to-rose-500/10',
    metric: '95%+',
    metricLabel: 'Accuracy Rate',
  },
  {
    title: 'Speed & Low Latency',
    description: 'Optimized inference for real-time responses. No external API delays.',
    details: 'Sub-100ms response times, edge deployment, GPU acceleration',
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    gradient: 'from-amber-600 via-yellow-500 to-orange-400',
    bgGradient: 'from-amber-500/10 via-yellow-500/10 to-orange-500/10',
    metric: '<100ms',
    metricLabel: 'Response Time',
  },
  {
    title: 'Cost Efficiency',
    description: 'Reduce API costs by 90% compared to external LLM services.',
    details: 'No per-token charges, predictable pricing, scale efficiently',
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    gradient: 'from-indigo-600 via-blue-500 to-cyan-400',
    bgGradient: 'from-indigo-500/10 via-blue-500/10 to-cyan-500/10',
    metric: '90%',
    metricLabel: 'Cost Savings',
  },
  {
    title: 'Scalability',
    description: 'Scale from startup to enterprise without infrastructure changes.',
    details: 'Horizontal scaling, auto-scaling, load balancing, multi-region',
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
      </svg>
    ),
    gradient: 'from-rose-600 via-pink-500 to-red-400',
    bgGradient: 'from-rose-500/10 via-pink-500/10 to-red-500/10',
    metric: '∞',
    metricLabel: 'Unlimited Scale',
  },
]

export default function Benefits() {
  // Animation is now handled by Framer Motion's whileInView

  return (
    <section
      id="benefits"
      className="relative py-32 bg-dark-navy text-white overflow-hidden"
    >
      {/* Premium Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-gradient-to-r from-warm-yellow/10 via-yellow-500/10 to-orange-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-gradient-to-r from-blue-500/10 via-cyan-500/10 to-teal-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-purple-500/5 via-pink-500/5 to-rose-500/5 rounded-full blur-3xl" />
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
              Benefits
            </span>
          </motion.div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-8 leading-tight" style={{ fontFamily: 'Poppins, sans-serif' }}>
            Enterprise <span className="bg-gradient-to-r from-warm-yellow via-yellow-400 to-warm-yellow bg-clip-text text-transparent">Benefits</span>
          </h2>
          <p className="text-2xl md:text-3xl text-gray-300 max-w-4xl mx-auto leading-relaxed font-medium">
            Why leading organizations choose Hunu.ai for their LLM infrastructure
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto mb-16">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              className="group"
              initial={{ opacity: 0, y: 60, scale: 0.85, rotateY: 15 }}
              whileInView={{ opacity: 1, y: 0, scale: 1, rotateY: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: index * 0.15 }}
              whileHover={{ y: -16, scale: 1.04 }}
            >
              <div className="relative h-full">
                {/* Multi-layer Glow */}
                <div className={`absolute -inset-2 bg-gradient-to-br ${benefit.gradient} rounded-[2rem] blur-2xl opacity-0 group-hover:opacity-40 transition-opacity duration-700`} />
                <div className={`absolute -inset-1 bg-gradient-to-br ${benefit.gradient} rounded-[1.75rem] blur-xl opacity-0 group-hover:opacity-20 transition-opacity duration-500`} />
                
                {/* Card */}
                <div className="relative bg-white/10 backdrop-blur-2xl rounded-[1.5rem] p-8 border-2 border-white/20 shadow-2xl group-hover:shadow-[0_30px_60px_-15px_rgba(255,255,255,0.1)] group-hover:border-warm-yellow/40 transition-all duration-700 h-full overflow-hidden">
                  {/* Animated Background */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${benefit.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-700`} />
                  
                  {/* Decorative Corners */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-warm-yellow/5 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-blue-500/5 to-transparent rounded-tr-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  {/* Icon */}
                  <div className="relative mb-6">
                    <div className={`absolute -inset-4 bg-gradient-to-br ${benefit.gradient} rounded-3xl blur-2xl opacity-0 group-hover:opacity-30 transition-opacity duration-500`} />
                    <div className={`absolute -inset-2 bg-gradient-to-br ${benefit.gradient} rounded-2xl blur-lg opacity-20 group-hover:opacity-50 transition-opacity duration-500`} />
                    <div className={`relative inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br ${benefit.gradient} rounded-2xl text-white shadow-2xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}>
                      <div className="absolute inset-0 bg-white/20 rounded-2xl blur-sm" />
                      {benefit.icon}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="relative z-10">
                    <h3 className="text-2xl font-bold mb-3 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-white group-hover:via-gray-200 group-hover:to-white group-hover:bg-clip-text transition-all duration-500" style={{ fontFamily: 'Poppins, sans-serif' }}>
                      {benefit.title}
                    </h3>
                    
                    <p className="text-gray-300 font-semibold text-base mb-3 leading-relaxed">
                      {benefit.description}
                    </p>
                    
                    <p className="text-gray-400 font-medium text-sm mb-6 leading-relaxed">
                      {benefit.details}
                    </p>

                    {/* Metric Badge */}
                    <div className={`inline-flex items-center gap-3 px-5 py-2.5 bg-gradient-to-r ${benefit.bgGradient} rounded-full border border-white/20 group-hover:border-warm-yellow/40 transition-colors duration-500`}>
                      <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${benefit.gradient} animate-pulse`} />
                      <div>
                        <div className="text-lg font-bold text-white">{benefit.metric}</div>
                        <div className="text-xs text-gray-400 font-medium">{benefit.metricLabel}</div>
                      </div>
                    </div>
                  </div>

                  {/* Bottom Accent */}
                  <motion.div
                    className={`absolute bottom-0 left-0 right-0 h-1.5 bg-gradient-to-r ${benefit.gradient} rounded-b-[1.5rem] opacity-0 group-hover:opacity-100`}
                    initial={{ scaleX: 0 }}
                    whileHover={{ scaleX: 1 }}
                    transition={{ duration: 0.5 }}
                  />

                  {/* Shine Effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out rounded-[1.5rem]" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Comparison Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="max-w-5xl mx-auto"
        >
          <div className="bg-gradient-to-r from-white/10 via-warm-yellow/20 to-white/10 backdrop-blur-xl rounded-3xl p-10 border-2 border-warm-yellow/30">
            <h3 className="text-3xl font-bold text-center mb-8" style={{ fontFamily: 'Poppins, sans-serif' }}>
              Hunu.ai vs. External LLM APIs
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div>
                <div className="text-4xl font-bold text-warm-yellow mb-2">100%</div>
                <p className="text-gray-300 font-medium">Data Privacy</p>
                <p className="text-gray-500 text-sm mt-1">vs. 0% with external APIs</p>
              </div>
              <div>
                <div className="text-4xl font-bold text-warm-yellow mb-2">90%</div>
                <p className="text-gray-300 font-medium">Cost Reduction</p>
                <p className="text-gray-500 text-sm mt-1">vs. per-token pricing</p>
              </div>
              <div>
                <div className="text-4xl font-bold text-warm-yellow mb-2">10x</div>
                <p className="text-gray-300 font-medium">Faster Response</p>
                <p className="text-gray-500 text-sm mt-1">vs. external API calls</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

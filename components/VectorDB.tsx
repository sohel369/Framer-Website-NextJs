'use client'

import { motion } from 'framer-motion'

const features = [
  {
    title: 'FAISS / Weaviate',
    description: 'High-performance vector database for similarity search',
    details: 'Millions of vectors, sub-millisecond queries',
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
      </svg>
    ),
    gradient: 'from-blue-600 via-cyan-500 to-teal-400',
    bgGradient: 'from-blue-500/10 via-cyan-500/10 to-teal-500/10',
    stats: '10M+ vectors',
    color: 'blue',
  },
  {
    title: 'Docker + Kubernetes',
    description: 'Container orchestration for scalable deployment',
    details: 'Auto-scaling, load balancing, zero-downtime updates',
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
      </svg>
    ),
    gradient: 'from-indigo-600 via-purple-500 to-pink-400',
    bgGradient: 'from-indigo-500/10 via-purple-500/10 to-pink-500/10',
    stats: '99.9% uptime',
    color: 'purple',
  },
  {
    title: 'GPU Acceleration',
    description: 'Leverage GPU power for faster inference',
    details: 'NVIDIA CUDA, TensorRT optimization, batch processing',
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    gradient: 'from-amber-600 via-yellow-500 to-orange-400',
    bgGradient: 'from-amber-500/10 via-yellow-500/10 to-orange-500/10',
    stats: '100x faster',
    color: 'amber',
  },
]

export default function VectorDB() {
  return (
    <section
      id="vector-db"
      className="relative py-32 bg-gradient-to-b from-white via-gray-50/50 to-white overflow-hidden"
    >
      {/* Premium Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Animated Gradient Orbs */}
        <div className="absolute top-20 right-20 w-[500px] h-[500px] bg-gradient-to-r from-blue-500/10 via-cyan-500/10 to-teal-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 left-20 w-[500px] h-[500px] bg-gradient-to-r from-purple-500/10 via-pink-500/10 to-rose-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-amber-500/5 via-yellow-500/5 to-orange-500/5 rounded-full blur-3xl" />
        
        {/* Grid Pattern */}
        <div className="absolute inset-0 opacity-[0.015]" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 0h100v100H0z' fill='none'/%3E%3Cpath d='M0 0l100 100M100 0L0 100' stroke='%23000' stroke-width='1'/%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Premium Header */}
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
              Infrastructure
            </span>
          </motion.div>
          
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-dark-navy mb-8 leading-tight" style={{ fontFamily: 'Poppins, sans-serif' }}>
            Vector Database &{' '}
            <span className="relative inline-block">
              <span className="relative z-10 bg-gradient-to-r from-warm-yellow via-yellow-400 to-warm-yellow bg-clip-text text-transparent">
                Compute
              </span>
              <motion.span
                initial={{ width: 0 }}
                whileInView={{ width: '100%' }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.5 }}
                className="absolute bottom-3 left-0 h-6 bg-warm-yellow/20 -z-0 rounded-lg"
              />
            </span>
          </h2>
          
          <p className="text-2xl md:text-3xl text-dark-gray/70 max-w-4xl mx-auto leading-relaxed font-medium">
            Enterprise-grade infrastructure for vector operations and orchestration
          </p>
        </motion.div>

        {/* Premium Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10 max-w-7xl mx-auto mb-16">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="vector-card group"
              initial={{ opacity: 0, y: 80, scale: 0.85 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              whileHover={{ y: -16, scale: 1.04 }}
            >
              <div className="relative h-full">
                {/* Multi-layer Glow Effects */}
                <div className={`absolute -inset-2 bg-gradient-to-br ${feature.gradient} rounded-[2rem] blur-2xl opacity-0 group-hover:opacity-40 transition-opacity duration-700`} />
                <div className={`absolute -inset-1 bg-gradient-to-br ${feature.gradient} rounded-[1.75rem] blur-xl opacity-0 group-hover:opacity-20 transition-opacity duration-500`} />
                
                {/* Main Card */}
                <div className="relative bg-white/90 backdrop-blur-2xl rounded-[1.5rem] p-10 border-2 border-gray-200/60 shadow-2xl group-hover:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.3)] group-hover:border-warm-yellow/30 transition-all duration-700 h-full overflow-hidden">
                  {/* Animated Background Pattern */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${feature.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-700`} />
                  
                  {/* Decorative Corner Elements */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-warm-yellow/5 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-blue-500/5 to-transparent rounded-tr-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  {/* Icon Container with Enhanced Effects */}
                  <div className="relative mb-8">
                    {/* Outer Glow */}
                    <div className={`absolute -inset-4 bg-gradient-to-br ${feature.gradient} rounded-3xl blur-2xl opacity-0 group-hover:opacity-30 transition-opacity duration-500`} />
                    {/* Middle Glow */}
                    <div className={`absolute -inset-2 bg-gradient-to-br ${feature.gradient} rounded-2xl blur-lg opacity-20 group-hover:opacity-50 transition-opacity duration-500`} />
                    {/* Icon */}
                    <div className={`relative inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br ${feature.gradient} rounded-2xl text-white shadow-2xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}>
                      <div className="absolute inset-0 bg-white/20 rounded-2xl blur-sm" />
                      {feature.icon}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="relative z-10">
                    <h3 className="text-3xl font-bold text-dark-navy mb-4 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-dark-navy group-hover:via-dark-gray group-hover:to-dark-navy group-hover:bg-clip-text transition-all duration-500" style={{ fontFamily: 'Poppins, sans-serif' }}>
                      {feature.title}
                    </h3>
                    
                    <p className="text-dark-gray/80 font-semibold text-lg mb-4 leading-relaxed">
                      {feature.description}
                    </p>
                    
                    <p className="text-dark-gray/60 font-medium text-sm mb-6 leading-relaxed">
                      {feature.details}
                    </p>

                    {/* Stats Badge */}
                    <motion.div 
                      className={`inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r ${feature.bgGradient} rounded-full border border-gray-200/50 group-hover:border-warm-yellow/30 transition-colors duration-500`}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: 0.8 + index * 0.2 }}
                    >
                      <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${feature.gradient} animate-pulse`} />
                      <span className="text-sm font-bold text-dark-navy">
                        {feature.stats}
                      </span>
                    </motion.div>
                  </div>

                  {/* Bottom Accent Bar */}
                  <motion.div
                    className={`absolute bottom-0 left-0 right-0 h-1.5 bg-gradient-to-r ${feature.gradient} rounded-b-[1.5rem] opacity-0 group-hover:opacity-100`}
                    initial={{ scaleX: 0 }}
                    whileHover={{ scaleX: 1 }}
                    transition={{ duration: 0.5 }}
                  />

                  {/* Shine Effect on Hover */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out rounded-[1.5rem]" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Premium Info Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="max-w-5xl mx-auto"
        >
          <div className="bg-gradient-to-r from-dark-navy/5 via-warm-yellow/10 to-dark-navy/5 rounded-3xl p-8 md:p-12 border-2 border-warm-yellow/20 backdrop-blur-sm">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="text-4xl font-bold text-dark-navy mb-2" style={{ fontFamily: 'Poppins, sans-serif' }}>
                  <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">99.99%</span>
                </div>
                <p className="text-dark-gray/70 font-medium">Uptime SLA</p>
              </div>
              <div>
                <div className="text-4xl font-bold text-dark-navy mb-2" style={{ fontFamily: 'Poppins, sans-serif' }}>
                  <span className="bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">&lt;1ms</span>
                </div>
                <p className="text-dark-gray/70 font-medium">Query Latency</p>
              </div>
              <div>
                <div className="text-4xl font-bold text-dark-navy mb-2" style={{ fontFamily: 'Poppins, sans-serif' }}>
                  <span className="bg-gradient-to-r from-amber-600 to-orange-500 bg-clip-text text-transparent">∞</span>
                </div>
                <p className="text-dark-gray/70 font-medium">Scalability</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

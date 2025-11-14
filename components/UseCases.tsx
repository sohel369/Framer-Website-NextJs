'use client'

import { motion } from 'framer-motion'

const useCases = [
  {
    title: 'Internal Knowledge Base Assistant',
    description: 'Answer employee questions instantly using your company documentation',
    details: 'RAG-powered search, multi-document support, citation tracking',
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
    gradient: 'from-blue-600 via-cyan-500 to-teal-400',
    metric: '80%',
    metricLabel: 'Faster Resolution',
    features: ['Document search', 'Q&A system', 'Citation tracking'],
  },
  {
    title: 'AI Copilot for Finance',
    description: 'Analyze financial data and generate reports with natural language queries',
    details: 'SQL generation, data visualization, automated reporting',
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    gradient: 'from-emerald-600 via-green-500 to-lime-400',
    metric: '60%',
    metricLabel: 'Time Saved',
    features: ['SQL queries', 'Report generation', 'Data analysis'],
  },
  {
    title: 'Legal Document Drafting',
    description: 'Assist legal teams with contract analysis and document generation',
    details: 'Contract review, clause extraction, compliance checking',
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
    gradient: 'from-purple-600 via-pink-500 to-rose-400',
    metric: '70%',
    metricLabel: 'Faster Review',
    features: ['Contract analysis', 'Clause extraction', 'Risk assessment'],
  },
  {
    title: 'Engineering Q&A',
    description: 'Technical support system trained on your codebase and documentation',
    details: 'Code search, API documentation, troubleshooting guides',
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    gradient: 'from-amber-600 via-yellow-500 to-orange-400',
    metric: '90%',
    metricLabel: 'Accuracy',
    features: ['Code search', 'API docs', 'Troubleshooting'],
  },
  {
    title: 'Retail Operations Chatbot',
    description: 'Customer service automation with deep product knowledge',
    details: 'Product recommendations, order tracking, inventory queries',
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
      </svg>
    ),
    gradient: 'from-rose-600 via-pink-500 to-red-400',
    metric: '24/7',
    metricLabel: 'Availability',
    features: ['Product search', 'Order support', 'Recommendations'],
  },
  {
    title: 'Healthcare Documentation',
    description: 'Assist medical staff with patient records and clinical documentation',
    details: 'EHR integration, clinical notes, diagnosis assistance',
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
    gradient: 'from-red-600 via-rose-500 to-pink-400',
    metric: 'HIPAA',
    metricLabel: 'Compliant',
    features: ['EHR integration', 'Clinical notes', 'HIPAA compliant'],
  },
]

export default function UseCases() {
  // Animation is now handled by Framer Motion's whileInView

  return (
    <section
      id="use-cases"
      className="relative py-32 bg-gradient-to-b from-gray-50 via-white to-gray-50 overflow-hidden"
    >
      {/* Premium Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-20 w-[500px] h-[500px] bg-gradient-to-r from-blue-500/10 via-cyan-500/10 to-teal-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 left-20 w-[500px] h-[500px] bg-gradient-to-r from-purple-500/10 via-pink-500/10 to-rose-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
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
              Use Cases
            </span>
          </motion.div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-dark-navy mb-8 leading-tight" style={{ fontFamily: 'Poppins, sans-serif' }}>
            Enterprise <span className="bg-gradient-to-r from-warm-yellow via-yellow-400 to-warm-yellow bg-clip-text text-transparent">Use Cases</span>
          </h2>
          <p className="text-2xl md:text-3xl text-dark-gray/70 max-w-4xl mx-auto leading-relaxed font-medium">
            Transform your business operations with private LLM technology
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {useCases.map((useCase, index) => (
            <motion.div
              key={index}
              className="group"
              initial={{ opacity: 0, y: 60, scale: 0.9, rotateY: 10 }}
              whileInView={{ opacity: 1, y: 0, scale: 1, rotateY: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              whileHover={{ y: -16, scale: 1.04 }}
            >
              <div className="relative h-full">
                {/* Multi-layer Glow */}
                <div className={`absolute -inset-2 bg-gradient-to-br ${useCase.gradient} rounded-[2rem] blur-2xl opacity-0 group-hover:opacity-30 transition-opacity duration-700`} />
                <div className={`absolute -inset-1 bg-gradient-to-br ${useCase.gradient} rounded-[1.75rem] blur-xl opacity-0 group-hover:opacity-20 transition-opacity duration-500`} />
                
                {/* Card */}
                <div className="relative bg-white/90 backdrop-blur-2xl rounded-[1.5rem] p-8 border-2 border-gray-200/60 shadow-2xl group-hover:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.3)] group-hover:border-warm-yellow/30 transition-all duration-700 h-full overflow-hidden">
                  {/* Animated Background */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${useCase.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-700`} />
                  
                  {/* Decorative Corners */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-warm-yellow/5 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-blue-500/5 to-transparent rounded-tr-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  {/* Icon */}
                  <div className="relative mb-6">
                    <div className={`absolute -inset-4 bg-gradient-to-br ${useCase.gradient} rounded-3xl blur-2xl opacity-0 group-hover:opacity-30 transition-opacity duration-500`} />
                    <div className={`absolute -inset-2 bg-gradient-to-br ${useCase.gradient} rounded-2xl blur-lg opacity-20 group-hover:opacity-50 transition-opacity duration-500`} />
                    <div className={`relative inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br ${useCase.gradient} rounded-2xl text-white shadow-2xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}>
                      <div className="absolute inset-0 bg-white/20 rounded-2xl blur-sm" />
                      {useCase.icon}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="relative z-10">
                    <h3 className="text-2xl font-bold text-dark-navy mb-3 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-dark-navy group-hover:via-dark-gray group-hover:to-dark-navy group-hover:bg-clip-text transition-all duration-500" style={{ fontFamily: 'Poppins, sans-serif' }}>
                      {useCase.title}
                    </h3>
                    
                    <p className="text-dark-gray/80 font-semibold text-base mb-3 leading-relaxed">
                      {useCase.description}
                    </p>
                    
                    <p className="text-dark-gray/60 font-medium text-sm mb-6 leading-relaxed">
                      {useCase.details}
                    </p>

                    {/* Features List */}
                    <div className="mb-6 space-y-2">
                      {useCase.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-sm">
                          <svg className="w-4 h-4 text-warm-yellow flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                          <span className="text-dark-gray/70 font-medium">{feature}</span>
                        </div>
                      ))}
                    </div>

                    {/* Metric Badge */}
                    <div className={`inline-flex items-center gap-3 px-5 py-2.5 bg-gradient-to-r ${useCase.gradient} bg-opacity-10 rounded-full border border-gray-200/50 group-hover:border-warm-yellow/40 transition-colors duration-500`}>
                      <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${useCase.gradient} animate-pulse`} />
                      <div>
                        <div className="text-lg font-bold text-dark-navy">{useCase.metric}</div>
                        <div className="text-xs text-dark-gray/60 font-medium">{useCase.metricLabel}</div>
                      </div>
                    </div>
                  </div>

                  {/* Bottom Accent */}
                  <motion.div
                    className={`absolute bottom-0 left-0 right-0 h-1.5 bg-gradient-to-r ${useCase.gradient} rounded-b-[1.5rem] opacity-0 group-hover:opacity-100`}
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
      </div>
    </section>
  )
}

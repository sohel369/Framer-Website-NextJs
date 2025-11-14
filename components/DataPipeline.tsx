'use client'

import { motion } from 'framer-motion'

const connectors = [
  {
    name: 'CRM',
    description: 'Salesforce, HubSpot, Dynamics',
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
    gradient: 'from-blue-600 via-cyan-500 to-teal-400',
    bgGradient: 'from-blue-500/10 via-cyan-500/10 to-teal-500/10',
    count: '50+',
  },
  {
    name: 'ERP',
    description: 'SAP, Oracle, NetSuite',
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    gradient: 'from-purple-600 via-pink-500 to-rose-400',
    bgGradient: 'from-purple-500/10 via-pink-500/10 to-rose-500/10',
    count: '30+',
  },
  {
    name: 'SharePoint',
    description: 'Office 365, OneDrive, Teams',
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
      </svg>
    ),
    gradient: 'from-emerald-600 via-green-500 to-lime-400',
    bgGradient: 'from-emerald-500/10 via-green-500/10 to-lime-500/10',
    count: '20+',
  },
  {
    name: 'Databases',
    description: 'PostgreSQL, MySQL, MongoDB',
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
      </svg>
    ),
    gradient: 'from-amber-600 via-yellow-500 to-orange-400',
    bgGradient: 'from-amber-500/10 via-yellow-500/10 to-orange-500/10',
    count: '15+',
  },
  {
    name: 'APIs',
    description: 'REST, GraphQL, Webhooks',
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
    gradient: 'from-indigo-600 via-blue-500 to-cyan-400',
    bgGradient: 'from-indigo-500/10 via-blue-500/10 to-cyan-500/10',
    count: '100+',
  },
  {
    name: 'Cloud Storage',
    description: 'S3, Azure, GCS',
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
      </svg>
    ),
    gradient: 'from-rose-600 via-pink-500 to-red-400',
    bgGradient: 'from-rose-500/10 via-pink-500/10 to-red-500/10',
    count: '10+',
  },
]

const pipelineSteps = [
  {
    title: 'Data Ingestion',
    description: 'Automated data collection from all sources',
    details: 'Real-time sync, batch processing, schema mapping',
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
      </svg>
    ),
    gradient: 'from-blue-600 via-cyan-500 to-teal-400',
    bgGradient: 'from-blue-500/10 via-cyan-500/10 to-teal-500/10',
    metric: '100+',
    metricLabel: 'Data Sources',
  },
  {
    title: 'Preprocessing & Tokenization',
    description: 'Text cleaning, normalization, and token extraction',
    details: 'Multi-language support, custom tokenizers, deduplication',
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    ),
    gradient: 'from-purple-600 via-pink-500 to-rose-400',
    bgGradient: 'from-purple-500/10 via-pink-500/10 to-rose-500/10',
    metric: '1M+',
    metricLabel: 'Tokens/sec',
  },
  {
    title: 'Vectorization & Embedding',
    description: 'Convert tokens to high-dimensional vectors',
    details: 'Custom embeddings, similarity search, indexing',
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    gradient: 'from-emerald-600 via-green-500 to-lime-400',
    bgGradient: 'from-emerald-500/10 via-green-500/10 to-lime-500/10',
    metric: '1536D',
    metricLabel: 'Dimensions',
  },
  {
    title: 'Fine-Tuning & Training',
    description: 'Domain-specific model training on your data',
    details: 'LoRA, QLoRA, full fine-tuning, hyperparameter optimization',
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
    gradient: 'from-amber-600 via-yellow-500 to-orange-400',
    bgGradient: 'from-amber-500/10 via-yellow-500/10 to-orange-500/10',
    metric: '95%+',
    metricLabel: 'Accuracy',
  },
  {
    title: 'Validation & Testing',
    description: 'Comprehensive model evaluation and quality assurance',
    details: 'A/B testing, performance metrics, bias detection',
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    gradient: 'from-indigo-600 via-blue-500 to-cyan-400',
    bgGradient: 'from-indigo-500/10 via-blue-500/10 to-cyan-500/10',
    metric: '99.9%',
    metricLabel: 'Reliability',
  },
  {
    title: 'Deployment & Monitoring',
    description: 'Production deployment with real-time monitoring',
    details: 'Auto-scaling, health checks, performance tracking, alerts',
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    gradient: 'from-rose-600 via-pink-500 to-red-400',
    bgGradient: 'from-rose-500/10 via-pink-500/10 to-red-500/10',
    metric: '<100ms',
    metricLabel: 'Latency',
  },
]

export default function DataPipeline() {
  return (
    <section
      id="data-pipeline"
      className="relative py-32 bg-dark-navy text-white overflow-hidden"
    >
      {/* Premium Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-gradient-to-r from-warm-yellow/10 via-yellow-500/10 to-orange-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-gradient-to-r from-blue-500/10 via-cyan-500/10 to-teal-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-purple-500/5 via-pink-500/5 to-rose-500/5 rounded-full blur-3xl" />
        <div className="absolute inset-0 opacity-[0.015]" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 0h100v100H0z' fill='none'/%3E%3Cpath d='M0 0l100 100M100 0L0 100' stroke='%23fff' stroke-width='1'/%3E%3C/svg%3E")`,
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
              Pipeline
            </span>
          </motion.div>
          
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-8 leading-tight" style={{ fontFamily: 'Poppins, sans-serif' }}>
            Data &{' '}
            <span className="relative inline-block">
              <span className="relative z-10 bg-gradient-to-r from-warm-yellow via-yellow-400 to-warm-yellow bg-clip-text text-transparent">
                Fine-Tuning
              </span>
              <motion.span
                initial={{ width: 0 }}
                whileInView={{ width: '100%' }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.5 }}
                className="absolute bottom-3 left-0 h-6 bg-warm-yellow/20 -z-0 rounded-lg"
              />
            </span>
            {' '}Pipeline
          </h2>
          
          <p className="text-2xl md:text-3xl text-gray-300 max-w-4xl mx-auto leading-relaxed font-medium">
            Seamlessly connect your enterprise data sources and train custom LLMs with enterprise-grade infrastructure
          </p>
        </motion.div>

        {/* Enterprise Data Connectors */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-24"
        >
          <h3 className="text-3xl font-bold mb-12 text-center text-white" style={{ fontFamily: 'Poppins, sans-serif' }}>
            Enterprise Data Connectors
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6 max-w-7xl mx-auto">
            {connectors.map((connector, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -12, scale: 1.05 }}
                className="group"
              >
                <div className="relative h-full">
                  {/* Multi-layer Glow */}
                  <div className={`absolute -inset-1 bg-gradient-to-br ${connector.gradient} rounded-2xl blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-500`} />
                  
                  {/* Card */}
                  <div className="relative bg-white/10 backdrop-blur-2xl rounded-xl sm:rounded-2xl p-4 sm:p-6 border-2 border-white/20 shadow-xl group-hover:shadow-2xl group-hover:border-warm-yellow/40 transition-all duration-500 h-full text-center">
                    {/* Icon */}
                    <div className="relative mb-4 flex justify-center">
                      <div className={`absolute -inset-2 bg-gradient-to-br ${connector.gradient} rounded-xl blur-lg opacity-20 group-hover:opacity-40 transition-opacity duration-500`} />
                      <div className={`relative inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br ${connector.gradient} rounded-xl text-white shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}>
                        {connector.icon}
                      </div>
                    </div>
                    
                    {/* Content */}
                    <h4 className="text-lg font-bold mb-1" style={{ fontFamily: 'Poppins, sans-serif' }}>
                      {connector.name}
                    </h4>
                    <p className="text-xs text-gray-400 mb-3 font-medium">
                      {connector.description}
                    </p>
                    <div className={`inline-flex items-center gap-1.5 px-3 py-1 bg-gradient-to-r ${connector.bgGradient} rounded-full border border-white/10`}>
                      <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${connector.gradient} animate-pulse`} />
                      <span className="text-xs font-bold text-white">{connector.count} connectors</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Pipeline Steps */}
        <div className="max-w-7xl mx-auto">
          <h3 className="text-3xl font-bold mb-12 text-center text-white" style={{ fontFamily: 'Poppins, sans-serif' }}>
            End-to-End Pipeline
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {pipelineSteps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 60, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                whileHover={{ y: -16, scale: 1.02 }}
                className="group"
              >
                <div className="relative h-full">
                  {/* Multi-layer Glow */}
                  <div className={`absolute -inset-2 bg-gradient-to-br ${step.gradient} rounded-[2rem] blur-2xl opacity-0 group-hover:opacity-40 transition-opacity duration-700`} />
                  <div className={`absolute -inset-1 bg-gradient-to-br ${step.gradient} rounded-[1.75rem] blur-xl opacity-0 group-hover:opacity-20 transition-opacity duration-500`} />
                  
                  {/* Card */}
                  <div className="relative bg-white/10 backdrop-blur-2xl rounded-[1.5rem] p-8 border-2 border-white/20 shadow-2xl group-hover:shadow-[0_30px_60px_-15px_rgba(255,255,255,0.1)] group-hover:border-warm-yellow/40 transition-all duration-700 h-full overflow-hidden">
                    {/* Animated Background */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${step.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-700`} />
                    
                    {/* Decorative Corners */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-warm-yellow/5 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-blue-500/5 to-transparent rounded-tr-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                    {/* Step Number */}
                    <div className="relative z-10 mb-6">
                      <div className={`inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br ${step.gradient} rounded-xl text-white font-bold text-lg shadow-lg mb-4`}>
                        {index + 1}
                      </div>
                    </div>

                    {/* Icon */}
                    <div className="relative mb-6">
                      <div className={`absolute -inset-4 bg-gradient-to-br ${step.gradient} rounded-3xl blur-2xl opacity-0 group-hover:opacity-30 transition-opacity duration-500`} />
                      <div className={`absolute -inset-2 bg-gradient-to-br ${step.gradient} rounded-2xl blur-lg opacity-20 group-hover:opacity-50 transition-opacity duration-500`} />
                      <div className={`relative inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br ${step.gradient} rounded-2xl text-white shadow-2xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}>
                        <div className="absolute inset-0 bg-white/20 rounded-2xl blur-sm" />
                        {step.icon}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="relative z-10">
                      <h4 className="text-2xl font-bold mb-3 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-white group-hover:via-gray-200 group-hover:to-white group-hover:bg-clip-text transition-all duration-500" style={{ fontFamily: 'Poppins, sans-serif' }}>
                        {step.title}
                      </h4>
                      
                      <p className="text-gray-300 font-semibold text-base mb-3 leading-relaxed">
                        {step.description}
                      </p>
                      
                      <p className="text-gray-400 font-medium text-sm mb-6 leading-relaxed">
                        {step.details}
                      </p>

                      {/* Metric Badge */}
                      <div className={`inline-flex items-center gap-3 px-5 py-2.5 bg-gradient-to-r ${step.bgGradient} rounded-full border border-white/20 group-hover:border-warm-yellow/40 transition-colors duration-500`}>
                        <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${step.gradient} animate-pulse`} />
                        <div>
                          <div className="text-lg font-bold text-white">{step.metric}</div>
                          <div className="text-xs text-gray-400 font-medium">{step.metricLabel}</div>
                        </div>
                      </div>
                    </div>

                    {/* Bottom Accent */}
                    <motion.div
                      className={`absolute bottom-0 left-0 right-0 h-1.5 bg-gradient-to-r ${step.gradient} rounded-b-[1.5rem] opacity-0 group-hover:opacity-100`}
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
        </div>

        {/* Pipeline Flow Indicator */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 max-w-5xl mx-auto"
        >
          <div className="bg-gradient-to-r from-white/10 via-warm-yellow/20 to-white/10 backdrop-blur-xl rounded-3xl p-10 border-2 border-warm-yellow/30">
            <div className="flex items-center justify-center gap-4 flex-wrap">
              <div className="text-center">
                <div className="text-4xl font-bold text-warm-yellow mb-2" style={{ fontFamily: 'Poppins, sans-serif' }}>
                  <span className="bg-gradient-to-r from-warm-yellow to-yellow-400 bg-clip-text text-transparent">6</span>
                </div>
                <p className="text-gray-300 font-medium">Pipeline Stages</p>
              </div>
              <div className="w-px h-12 bg-white/20 hidden md:block" />
              <div className="text-center">
                <div className="text-4xl font-bold text-warm-yellow mb-2" style={{ fontFamily: 'Poppins, sans-serif' }}>
                  <span className="bg-gradient-to-r from-warm-yellow to-yellow-400 bg-clip-text text-transparent">100+</span>
                </div>
                <p className="text-gray-300 font-medium">Data Connectors</p>
              </div>
              <div className="w-px h-12 bg-white/20 hidden md:block" />
              <div className="text-center">
                <div className="text-4xl font-bold text-warm-yellow mb-2" style={{ fontFamily: 'Poppins, sans-serif' }}>
                  <span className="bg-gradient-to-r from-warm-yellow to-yellow-400 bg-clip-text text-transparent">24/7</span>
                </div>
                <p className="text-gray-300 font-medium">Automated Processing</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}


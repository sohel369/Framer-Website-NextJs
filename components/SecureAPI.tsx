'use client'

import { motion } from 'framer-motion'

const securityFeatures = [
  {
    name: 'OAuth2',
    description: 'Industry-standard authentication protocol',
    details: 'JWT tokens, refresh tokens, secure token storage',
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
      </svg>
    ),
    gradient: 'from-blue-600 via-cyan-500 to-teal-400',
    stat: '256-bit encryption',
  },
  {
    name: 'RBAC',
    description: 'Role-based access control for fine-grained permissions',
    details: 'Custom roles, permission inheritance, audit logs',
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
      </svg>
    ),
    gradient: 'from-purple-600 via-pink-500 to-rose-400',
    stat: 'Unlimited roles',
  },
  {
    name: 'SSO',
    description: 'Single sign-on integration with enterprise identity providers',
    details: 'SAML 2.0, OpenID Connect, Active Directory, Okta',
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    gradient: 'from-emerald-600 via-green-500 to-lime-400',
    stat: '20+ providers',
  },
  {
    name: 'Rate Limiting',
    description: 'Protect your API from abuse and ensure fair usage',
    details: 'Per-user limits, burst protection, custom quotas',
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    gradient: 'from-amber-600 via-yellow-500 to-orange-400',
    stat: '10K req/min',
  },
  {
    name: 'API Keys',
    description: 'Secure API key management with rotation support',
    details: 'Key generation, expiration, revocation, usage tracking',
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
      </svg>
    ),
    gradient: 'from-indigo-600 via-blue-500 to-cyan-400',
    stat: 'Auto-rotate',
  },
  {
    name: 'Audit Logging',
    description: 'Complete audit trail of all API access and changes',
    details: 'Immutable logs, compliance reports, real-time monitoring',
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
    gradient: 'from-red-600 via-rose-500 to-pink-400',
    stat: '7-year retention',
  },
]

const codeSnippet = `// Example API Integration
const response = await fetch('https://api.hunu.ai/v1/query', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer YOUR_TOKEN',
    'Content-Type': 'application/json',
    'X-API-Key': 'your-api-key'
  },
  body: JSON.stringify({
    query: 'What is our Q4 revenue?',
    context: 'finance',
    temperature: 0.7
  })
});

const data = await response.json();
console.log(data.response);`

const apiEndpoints = [
  { method: 'POST', path: '/v1/query', description: 'Query the LLM' },
  { method: 'GET', path: '/v1/models', description: 'List available models' },
  { method: 'POST', path: '/v1/embeddings', description: 'Generate embeddings' },
  { method: 'GET', path: '/v1/health', description: 'Health check' },
]

export default function SecureAPI() {
  // Animation is now handled by Framer Motion's whileInView

  return (
    <section
      id="secure-api"
      className="relative py-32 bg-gradient-to-b from-white via-gray-50/50 to-white overflow-hidden"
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
              Security
            </span>
          </motion.div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-dark-navy mb-8 leading-tight" style={{ fontFamily: 'Poppins, sans-serif' }}>
            Secure <span className="bg-gradient-to-r from-warm-yellow via-yellow-400 to-warm-yellow bg-clip-text text-transparent">API Layer</span>
          </h2>
          <p className="text-2xl md:text-3xl text-dark-gray/70 max-w-4xl mx-auto leading-relaxed font-medium">
            Enterprise-grade REST API with comprehensive security and authentication
          </p>
        </motion.div>

        <div className="max-w-7xl mx-auto">
          {/* Security Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {securityFeatures.map((feature, index) => (
              <motion.div
                key={index}
                className="group"
                initial={{ opacity: 0, y: 40, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                whileHover={{ y: -8, scale: 1.02 }}
              >
                <div className="relative h-full">
                  <div className={`absolute -inset-1 bg-gradient-to-br ${feature.gradient} rounded-3xl blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-500`} />
                  <div className="relative bg-white/90 backdrop-blur-xl rounded-3xl p-6 border-2 border-gray-200/60 shadow-xl group-hover:shadow-2xl group-hover:border-warm-yellow/30 transition-all duration-500 h-full">
                    <div className="relative mb-5">
                      <div className={`absolute -inset-2 bg-gradient-to-br ${feature.gradient} rounded-2xl blur-lg opacity-20 group-hover:opacity-40 transition-opacity duration-500`} />
                      <div className={`relative inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br ${feature.gradient} rounded-2xl text-white shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}>
                        {feature.icon}
                      </div>
                    </div>
                    <h4 className="text-xl font-bold text-dark-navy mb-2" style={{ fontFamily: 'Poppins, sans-serif' }}>
                      {feature.name}
                    </h4>
                    <p className="text-dark-gray/80 font-semibold text-sm mb-2">
                      {feature.description}
                    </p>
                    <p className="text-dark-gray/60 font-medium text-xs mb-4 leading-relaxed">
                      {feature.details}
                    </p>
                    <div className={`inline-flex items-center gap-2 px-3 py-1.5 bg-gradient-to-r ${feature.gradient} bg-opacity-10 rounded-full border border-gray-200/50`}>
                      <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${feature.gradient} animate-pulse`} />
                      <span className="text-xs font-bold text-dark-navy">{feature.stat}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Code Example & API Endpoints */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* Code Snippet */}
            <motion.div
              initial={{ opacity: 0, x: -30, scale: 0.95 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="bg-white/90 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border-2 border-gray-200/60">
                <h3 className="text-3xl font-bold text-dark-navy mb-6" style={{ fontFamily: 'Poppins, sans-serif' }}>
                  Integration Example
                </h3>
                <div className="relative">
                  <div className="absolute -inset-1 bg-gradient-to-r from-warm-yellow/20 to-blue-500/20 rounded-2xl blur-lg opacity-50" />
                  <div className="relative bg-dark-navy rounded-2xl p-6 shadow-2xl">
                    <div className="flex items-center gap-2 mb-4">
                      <div className="w-3 h-3 rounded-full bg-red-500" />
                      <div className="w-3 h-3 rounded-full bg-yellow-500" />
                      <div className="w-3 h-3 rounded-full bg-green-500" />
                    </div>
                    <pre className="text-sm text-gray-300 font-mono overflow-x-auto leading-relaxed">
                      <code>{codeSnippet}</code>
                    </pre>
                  </div>
                </div>
                <div className="mt-6 flex items-center gap-2 text-sm text-dark-gray/60">
                  <svg className="w-5 h-5 text-warm-yellow" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="font-medium">Ready-to-use code examples</span>
                </div>
              </div>
            </motion.div>

            {/* API Endpoints */}
            <motion.div
              initial={{ opacity: 0, x: 30, scale: 0.95 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <div className="bg-white/90 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border-2 border-gray-200/60">
                <h3 className="text-3xl font-bold text-dark-navy mb-6" style={{ fontFamily: 'Poppins, sans-serif' }}>
                  API Endpoints
                </h3>
                <div className="space-y-3">
                  {apiEndpoints.map((endpoint, index) => (
                    <motion.div
                      key={index}
                      whileHover={{ x: 5 }}
                      className="bg-gradient-to-r from-gray-50 to-white rounded-xl p-4 border border-gray-200/50 shadow-md hover:shadow-lg transition-all duration-300"
                    >
                      <div className="flex items-center gap-4">
                        <span className={`px-3 py-1 rounded-lg text-xs font-bold ${
                          endpoint.method === 'POST' ? 'bg-blue-100 text-blue-700' :
                          endpoint.method === 'GET' ? 'bg-green-100 text-green-700' :
                          'bg-gray-100 text-gray-700'
                        }`}>
                          {endpoint.method}
                        </span>
                        <code className="text-sm font-mono text-dark-navy font-semibold flex-1">
                          {endpoint.path}
                        </code>
                      </div>
                      <p className="text-xs text-dark-gray/60 mt-2 ml-20">{endpoint.description}</p>
                    </motion.div>
                  ))}
                </div>
                <div className="mt-6 p-4 bg-warm-yellow/10 rounded-xl border border-warm-yellow/20">
                  <p className="text-sm text-dark-gray/80 font-medium">
                    <span className="font-bold text-warm-yellow">✓</span> Full REST API documentation available
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}

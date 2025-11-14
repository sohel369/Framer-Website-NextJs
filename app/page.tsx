import Header from '@/components/Header'
import Hero from '@/components/Hero'
import HowItWorks from '@/components/HowItWorks'
import Architecture from '@/components/Architecture'
import DataPipeline from '@/components/DataPipeline'
import VectorDB from '@/components/VectorDB'
import SecureAPI from '@/components/SecureAPI'
import Benefits from '@/components/Benefits'
import CaseStudies from '@/components/CaseStudies'
import UseCases from '@/components/UseCases'
import Pricing from '@/components/Pricing'
import LeadForm from '@/components/LeadForm'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <HowItWorks />
      <Architecture />
      <DataPipeline />
      <VectorDB />
      <SecureAPI />
      <Benefits />
      <CaseStudies />
      <UseCases />
      <Pricing />
      <LeadForm />
      <Footer />
    </main>
  )
}


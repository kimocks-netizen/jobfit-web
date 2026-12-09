import { createFileRoute } from '@tanstack/react-router'
import { PublicLayout } from '@/components/layout/PublicLayout'
import { Hero } from '@/components/landing/Hero'
import { Features } from '@/components/landing/Features'
import { HowItWorks } from '@/components/landing/HowItWorks'
import { FeaturedJob } from '@/components/landing/FeaturedJob'
import { CallToAction } from '@/components/landing/CallToAction'

export const Route = createFileRoute('/')({
  component: LandingPage,
})

function LandingPage() {
  return (
    <PublicLayout>
      <Hero />
      <Features />
      <HowItWorks />
      <FeaturedJob />
      <CallToAction />
    </PublicLayout>
  )
}

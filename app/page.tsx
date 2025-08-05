import { Hero } from "@/components/hero"
import { FeaturedWork } from "@/components/featured-work"
import { Services } from "@/components/services"
import { CallToAction } from "@/components/call-to-action"
import { Testimonials } from "@/components/testimonials"

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedWork />
      <Services />
      <CallToAction />
      <Testimonials />
    </>
  )
}

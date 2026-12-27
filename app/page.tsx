import { Header } from '@/components/header'
import { Hero } from '@/components/hero'
import { Planner } from '@/components/planner'
import { Services } from '@/components/services'
import { Products } from '@/components/products'
import { Process } from '@/components/process'
import { About } from '@/components/about'
import { ContactCta } from '@/components/contact-cta'
import { Footer } from '@/components/footer'

export default function Home() {
  return (
    <>
      <Header />
      <main id="inhoud">
        <Hero />
        <Planner />
        <Services />
        <Products />
        <Process />
        <About />
        <ContactCta />
      </main>
      <Footer />
    </>
  )
}

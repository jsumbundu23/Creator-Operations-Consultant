import ScrollProgress from '@/components/ScrollProgress'
import Nav from '@/components/Nav'
import Hero from '@/components/Hero'
import About from '@/components/About'
import Services from '@/components/Services'
import Scheduling from '@/components/Scheduling'
import CreatorOS from '@/components/CreatorOS'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <Nav />
      <main>
        <Hero />
        <About />
        <Services />
        <Scheduling />
        <CreatorOS />
      </main>
      <Footer />
    </>
  )
}

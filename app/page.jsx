import { home } from '@/utils/profile'
import { contributions } from '@/utils/contributions.mjs'
import snapshot from '@/utils/merged.json'
import HeroSection from './components/homepage/hero-section'
import AboutSection from './components/homepage/about'
import Experience from './components/homepage/experience'
import Skills from './components/homepage/skills'
import Projects from './components/homepage/projects'
import Contributions from './components/Contributions'
import Education from './components/homepage/education'
import Certificates from './components/homepage/certificates'
import ContactSection from './components/homepage/contact'

export const metadata = { alternates: { canonical: home + '/' } }
export default async function Page() {
  const items = await contributions(snapshot)
  return (
    <>
      <HeroSection />
      <AboutSection />
      <Experience />
      <Skills />
      <Projects />
      <Contributions items={items} />
      <Education />
      <Certificates />
      <ContactSection />
    </>
  )
}

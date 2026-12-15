import { useEffect, useRef } from 'react'
import { registerScrollReveals } from '../animations/gsapAnimations'
import PageTransition from '../components/animations/PageTransition'
import { PROFILE } from '../data/profile'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import AboutPreview from '../sections/AboutPreview'
import ContactCTA from '../sections/ContactCTA'
import Hero from '../sections/Hero'
import SelectedWork from '../sections/SelectedWork'
import SkillsOverview from '../sections/SkillsOverview'

export default function Home() {
  const pageRef = useRef(null)

  useDocumentMeta({
    title: `${PROFILE.fullName} — ${PROFILE.role}`,
    description: PROFILE.tagline,
  })

  useEffect(() => {
    return registerScrollReveals(pageRef.current)
  }, [])

  return (
    <PageTransition>
      <div ref={pageRef}>
        <Hero />
        <SelectedWork />
        <SkillsOverview />
        <AboutPreview />
        <ContactCTA />
      </div>
    </PageTransition>
  )
}

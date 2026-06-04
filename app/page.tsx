import {
  AboutSection,
  ContactFooter,
  HeroSection,
  ProjectsSection,
  ResumeSection,
  ServicesSection,
  SiteHeader,
  SkillsSection,
} from '@/components/portfolio'

export default function PortfolioPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <HeroSection />
      <ServicesSection />
      <AboutSection />
      <SkillsSection />
      <ResumeSection />
      <ProjectsSection />
      <ContactFooter />
    </main>
  )
}

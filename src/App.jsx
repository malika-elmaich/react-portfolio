import Layout from './components/Layout'
import HeroSection from './components/HeroSection'
import AboutSection from './components/AboutSection'
import ProjectsSection from './components/ProjectsSection'
import ContactSection from './components/ContactSection'
import EducationSection from './components/EducationSection'
import TechStack from './components/SkillsSection'
import projects from './data/projects.json'

// App now composes sections. Content/data lives here and is passed to components.
export default function App() {
  // Projects imported from JSON data

  return (
    <Layout navLinks={[{ href: '#about', label: 'About' }, { href: '#projects', label: 'Projects' }, { href: '#education', label: 'Education' }, { href: '#contact', label: 'Contact' }]}> 
      <main id="home" className="max-w-6xl mx-auto px-6 py-16">
        <HeroSection name="Malika Elmaich" title="Frontend Developer & Data Analyst" subtitle="I build beautiful, accessible interfaces." />

        <AboutSection summary={"I'm a dedicated professional who combines the precision of data analytics with the creativity of front-end development.  I strive to create elegant, user-friendly solutions that make a real impact."} />

        <TechStack />

        <ProjectsSection projects={projects} />

        <EducationSection />

        <ContactSection />
      </main>
    </Layout>
  )
}

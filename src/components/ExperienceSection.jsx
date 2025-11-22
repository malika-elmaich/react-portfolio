import React from 'react'
import ExperienceItem from './ExperienceItem'

export default function ExperienceSection({ experiences = [] }) {
  return (
    <section id="experience" className="experience-section">
      <div className="container">
        <h2 className="section-title">Experience</h2>
        <div className="experience-list">
          {experiences.length
            ? experiences.map((e) => <ExperienceItem key={e.id || e.company} {...e} />)
            : (
              <ExperienceItem
                company="Company Inc"
                role="Frontend Engineer"
                period="2022 — Present"
                details={["Worked on web applications using React and Vite."]}
              />
            )}
        </div>
      </div>
    </section>
  )
}

import React from 'react'
import ProjectCard from './ProjectCard'

export default function ProjectsSection({ projects = [] }) {
  return (
    <section id="projects" className="projects-section py-12">
      <div className="container">
        <div className="flex items-center justify-between mb-6">
          <h2 className="section-title text-2xl font-bold">Projects</h2>
         
        </div>

        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.length
            ? projects.map((p) => <ProjectCard key={p.id || p.title} {...p} />)
            : (
              <ProjectCard
                title="Sample Project"
                description="A short description of a sample project."
                tags={["React", "Vite"]}
              />
            )}
        </div>
      </div>
    </section>
  )
}

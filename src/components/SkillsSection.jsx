import React from 'react'

const TECHS = [
  { id: 'html', name: 'HTML', color: '#E34F26' },
  { id: 'css', name: 'CSS', color: '#1572B6' },
  { id: 'js', name: 'JavaScript', color: '#F7DF1E', textColor: '#111827' },
  { id: 'react', name: 'React', color: '#61DAFB', textColor: '#0f172a' },
  { id: 'tailwind', name: 'Tailwind CSS', color: '#06B6D4' },
  { id: 'vite', name: 'Vite', color: '#646CFF' },
  { id: 'python', name: 'Python', color: 'linear-gradient(135deg,#306998 0%,#FFD43B 100%)', isGradient: true, textColor: '#0f172a' },
  { id: 'sql', name: 'SQL', color: '#336791' },
]

function TechBadge({ tech }) {
  const { name, color, isGradient, textColor } = tech
  const style = isGradient
    ? { backgroundImage: color }
    : { backgroundColor: color }

  const fg = textColor ?? '#ffffff'

  return (
    <div
      role="listitem"
      className="tech-badge rounded-lg p-4 flex items-center gap-3 transform transition hover:scale-105 hover:shadow-lg"
      style={style}
    >
      <div className="w-10 h-10 flex items-center justify-center rounded-md bg-white/20 flex-shrink-0">
        <span className="font-bold text-lg" style={{ color: fg }}>{name[0]}</span>
      </div>
      <div>
        <div className="text-sm font-medium" style={{ color: fg }}>{name}</div>
      </div>
    </div>
  )
}

export default function TechStack({ techs = TECHS }) {
  return (
    <section id="tech-stack" className="tech-stack-section py-12">
      <div className="container">
        <h2 className="section-title text-2xl font-bold mb-6">Tech Stack</h2>

        <div role="list" className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {techs.map((t) => (
            <TechBadge key={t.id} tech={t} />
          ))}
        </div>
      </div>
    </section>
  )
}

import React, { useEffect, useRef } from 'react'

export default function EducationSection({ education = [] }) {
  const containerRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.15 }
    )

    const els = containerRef.current?.querySelectorAll('.edu-card') || []
    els.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  const items = education.length
    ? education
    : [
        {
          id: 1,
          title: 'Certificate for ALX AI Starter Kit',
          issuer: 'ALX Africa',
          date: '12th March 2025',
          description: 'A certification in artificial intelligence fundamentals and contemporary applications.',
          image: 'https://savanna.alxafrica.com/rails/active_storage/blobs/redirect/eyJfcmFpbHMiOnsibWVzc2FnZSI6IkJBaHBBODZ5TEE9PSIsImV4cCI6bnVsbCwicHVyIjoiYmxvYl9pZCJ9fQ==--84ef4e27c7e6882077f2ac060ff9f21329bbf046/113-alx-ai-starter-kit-certificate-malika-elmaich.png',
        },
        {
          id: 2,
          title: 'Certificate for Professional Foundations',
          issuer: 'ALX Africa',
          date: '5th August 2025',
          description: 'A certification in professional foundations and career development skills.',
          image: 'https://savanna.alxafrica.com/rails/active_storage/blobs/redirect/eyJfcmFpbHMiOnsibWVzc2FnZSI6IkJBaHBBOCt5TEE9PSIsImV4cCI6bnVsbCwicHVyIjoiYmxvYl9pZCJ9fQ==--aeaa2bf60207f21137d152f7f213e6a48ba3cac4/89-professional-foundations-certificate-malika-elmaich.png',
        },
        {
          id: 3,
          title: 'Data Analysis Specialist',
          issuer: 'Data Institute',
          date: '2025',
          description: 'Practical data analysis for product and UX decisions.',
          image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=1a2b3c4d5e6f7g8h9i0j',
        },
      ]

  return (
    <section id="education" className="education-section py-12">
      <div className="container">
        <h2 className="section-title text-2xl font-bold mb-6">Certificates & Education</h2>

        <div ref={containerRef} className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {items.map((c) => (
            <article key={c.id} className="edu-card opacity-0 translate-y-6 transform transition duration-700 bg-white dark:bg-gray-800 rounded-lg shadow-sm overflow-hidden" aria-labelledby={`cert-${c.id}`}>
              <div className="relative overflow-hidden h-48">
                <img src={c.image} alt={c.title} className="w-full h-full object-cover transition-transform duration-500 ease-in-out transform hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              </div>

              <div className="p-4">
                <h3 id={`cert-${c.id}`} className="font-semibold text-lg">{c.title}</h3>
                <div className="text-sm text-gray-500 dark:text-gray-400">{c.issuer} • {c.date}</div>
                <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">{c.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
      <style>{`.edu-card.is-visible{opacity:1;transform:none}`}</style>
    </section>
  )
}

import React from 'react'

export default function AboutSection({ children, summary = '' }) {
  return (
    <section id="about" className="about-section py-12">
      <div className="container md:flex md:items-center md:gap-10">
        <div className="md:flex-1">
          <h2 className="text-2xl font-bold mb-3">About Me</h2>
          {summary ? <p className="text-white-600 dark:text-gray-300 mb-4">{summary}</p> : children}
          <ul className="grid sm:grid-cols-2 gap-2 text-sm text-gray-600 dark:text-gray-300">
            <li><strong className="text-white-800 dark:text-dark-100">Location:</strong> Morocco  / Guelmim</li>
            
            <li><strong className="text-white-800 dark:text-gray-100">Work:</strong> Freelance &amp; contract</li>
            <li><strong className="text-white-800 dark:text-gray-100">Focus:</strong> UI, performance, accessibility</li>
          </ul>
        </div>

        <div className="md:w-64 md:shrink-0 mt-6 md:mt-0">
          <div className="bg-gradient-to-tr from-indigo-600 to-blue-700 rounded-lg p-1 shadow-lg">
            <div className="bg-white dark:bg-gray-800 rounded-md p-4 flex items-center gap-4">
              <img src="icon.png" alt="Profile" className="w-16 h-16 rounded-full object-cover ring-2 ring-white dark:ring-gray-700" />
              <div>
                <div className="font-semibold">Soft Skills</div>
                <div className="text-sm text-gray-900 dark:text-gray-400">Communication Adaptability Discipline.</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

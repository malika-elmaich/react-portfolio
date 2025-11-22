import React from 'react'

export default function ProjectCard({ title, description, desc, demo, live, repo, tags = [], image }) {
  const text = description ?? desc
  const demoUrl = demo ?? live

  return (
    <article role="article" aria-labelledby={`proj-${title.replace(/\s+/g, '-')}`} className="bg-white dark:bg-gray-800 rounded-xl shadow-sm ring-1 ring-black/5 dark:ring-white/5 overflow-hidden flex flex-col hover:shadow-md transition">
      {image && <img src={image} alt={`${title} screenshot`} className="w-full h-44 object-cover" />}
      <div className="p-4 flex-1 flex flex-col">
        <h3 id={`proj-${title.replace(/\s+/g, '-')}`} className="font-semibold text-lg mb-2">{title}</h3>
        {text && <p className="text-sm text-gray-600 dark:text-gray-300 flex-1 leading-relaxed">{text}</p>}

        <div className="mt-4 flex flex-wrap gap-2">
          {tags.map((tech) => (
            <span key={tech} className="text-xs px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded-full text-gray-700 dark:text-gray-200">{tech}</span>
          ))}
        </div>

        <div className="mt-4 flex items-center gap-3">
          {demoUrl && <a href={demoUrl} aria-label={`Open ${title} live demo`} className="text-sm px-3 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-md">Live</a>}
          {repo && <a href={repo} aria-label={`View ${title} source code`} className="text-sm px-3 py-2 border border-gray-200 dark:border-gray-700 rounded-md hover:bg-gray-50 dark:hover:bg-gray-700">Code</a>}
        </div>
      </div>
    </article>
  )
}

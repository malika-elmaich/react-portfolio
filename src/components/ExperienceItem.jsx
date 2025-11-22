import React from 'react'

export default function ExperienceItem({ company, role, period, details = [] }) {
  return (
    <div className="experience-item">
      <div className="experience-head">
        <h3 className="experience-role font-semibold">{role}</h3>
        <div className="text-sm text-gray-600 dark:text-gray-400">{company} — {period}</div>
      </div>
      {details.length > 0 && (
        <ul className="mt-2 list-disc list-inside text-sm text-gray-600 dark:text-gray-400">
          {details.map((d, i) => <li key={i}>{d}</li>)}
        </ul>
      )}
    </div>
  )
}

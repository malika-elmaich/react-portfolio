import React from 'react'

export default function SocialLinks({ links = [] }) {
  const defaults = links.length
    ? links
    : [
        { href: 'https://twitter.com/', label: 'Twitter' },
        { href: 'https://github.com/', label: 'GitHub' },
        { href: 'https://linkedin.com/', label: 'LinkedIn' },
      ]

  return (
    <div className="flex items-center gap-4">
      {defaults.map((s) => (
        <a key={s.href} href={s.href} target="_blank" rel="noreferrer" className="text-sm text-gray-600 dark:text-gray-300 hover:text-indigo-500">{s.label}</a>
      ))}
    </div>
  )
}

import React from 'react'
import GradientText from './GradientText'

export default function Navbar({ dark = false, onToggleDark = () => {}, links = [] }) {
  return (
    <header className="sticky top-0 z-40 bg-white/60 dark:bg-gray-900/60 backdrop-blur-sm border-b border-gray-200 dark:border-gray-800">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-3">
          <span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-gradient-to-br from-indigo-600 to-blue-700 text-white font-bold">EM</span>
          <span className="font-semibold">ELMAICH MALIKA</span>
        </a>

        <nav className="hidden md:flex items-center gap-6 text-sm">
          {links.length ? (
            links.map((l) => (
              <a key={l.href} href={l.href} className="hover:text-indigo-500">{l.label}</a>
            ))
          ) : (
            <>
              <a href="#home" className="hover:text-indigo-500">Home</a>
              <a href="#about" className="hover:text-indigo-500">About</a>
              <a href="#projects" className="hover:text-indigo-500">Projects</a>
              <a href="#contact" className="hover:text-indigo-500">Contact</a>
            </>
          )}
        </nav>

        <div className="flex items-center gap-3">
          <button
            onClick={onToggleDark}
            aria-label="Toggle theme"
            className="p-2 rounded-md bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition"
          >
            {dark ? (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-yellow-400" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
                <path d="M10 3.22a.75.75 0 01.75.75v1.06a.75.75 0 01-1.5 0V3.97A.75.75 0 0110 3.22zM10 13.97a3.97 3.97 0 100-7.94 3.97 3.97 0 000 7.94zM4.22 9.25a.75.75 0 01.75-.75h1.06a.75.75 0 010 1.5H4.97a.75.75 0 01-.75-.75zM13.97 9.25a.75.75 0 01.75-.75h1.06a.75.75 0 010 1.5h-1.06a.75.75 0 01-.75-.75zM5.28 5.28a.75.75 0 011.06 0l.75.75a.75.75 0 11-1.06 1.06l-.75-.75a.75.75 0 010-1.06zM13.91 13.91a.75.75 0 011.06 0l.75.75a.75.75 0 11-1.06 1.06l-.75-.75a.75.75 0 010-1.06zM5.28 13.72a.75.75 0 010-1.06l.75-.75a.75.75 0 111.06 1.06l-.75.75a.75.75 0 01-1.06 0zM13.91 6.09a.75.75 0 010-1.06l.75-.75a.75.75 0 111.06 1.06l-.75.75a.75.75 0 01-1.06 0z" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-700 dark:text-gray-200" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
                <path d="M17.293 13.293A8 8 0 116.707 2.707 7 7 0 1017.293 13.293z" />
              </svg>
            )}
          </button>

          <div className="md:hidden">
            <a href="#projects" className="px-3 py-1 rounded-md bg-indigo-600 text-white text-sm">Projects</a>
          </div>
        </div>
      </div>
    </header>
  )
}


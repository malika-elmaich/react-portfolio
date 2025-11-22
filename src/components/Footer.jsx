import React from 'react'
import { Github, Linkedin, Mail } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="w-full border-t border-black-200 dark:border-black-800 mt-12">
      <div className="max-w-6xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center md:justify-between gap-4">
        <div className="text-sm text-black-500 dark:text-black-400">© 2025 Malika Elmaich</div>

        <div className="flex items-center gap-6">
          <a href="https://github.com/malika-elmaich" target="_blank" rel="noreferrer" aria-label="GitHub" className="transform transition duration-300 text-gray-900 dark:text-gray-300 hover:text-blue-500 hover:scale-210">
            <Github size={22} />
          </a>

          <a href="http://www.linkedin.com/in/malika-elmaich" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="transform transition duration-300 text-gray-900 dark:text-gray-300 hover:text-blue-500 hover:scale-210">
            <Linkedin size={22} />
          </a>

           <a href="malikaelmaich@gmail.com" aria-label="malikaelmaich@gmail.com" className="transform transition duration-300 text-gray-900 dark:text-gray-300 hover:text-blue-500 hover:scale-210">
            <Mail size={22} />
          </a>
        </div>
                        
      </div>
    </footer>
  )
}

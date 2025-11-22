import React, { useEffect, useState } from 'react'
import Navbar from './navbar'
import Footer from './Footer'

export default function Layout({ children, navLinks = [] }) {
  const [dark, setDark] = useState(() => {
    try {
      const v = localStorage.getItem('theme-dark')
      return v ? JSON.parse(v) : false
    } catch {
      return false
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem('theme-dark', JSON.stringify(dark))
    } catch {}
  }, [dark])

  return (
    <div className={dark ? 'dark' : ''}>
      <>
        <style>{`
.portfolio-bg { color: rgba(255,255,255,0.95) !important; }
.portfolio-bg a { color: inherit !important; }
.portfolio-bg .text-sm { color: rgba(255,255,255,0.9) !important; }

/* In light mode, elements that explicitly use light backgrounds should keep dark text for readability */
html:not(.dark) .portfolio-bg [class*="bg-white"],
html:not(.dark) .portfolio-bg [class*="bg-white"] *,
html:not(.dark) .portfolio-bg [class*="bg-gray-100"],
html:not(.dark) .portfolio-bg [class*="bg-gray-100"] *,
html:not(.dark) .portfolio-bg [class*="bg-gray-50"],
html:not(.dark) .portfolio-bg [class*="bg-gray-50"] * {
  color: rgba(17,24,39,1) !important; /* Tailwind gray-900 */
}

/* Ensure links inside light sections remain readable */
html:not(.dark) .portfolio-bg [class*="bg-white"] a,
html:not(.dark) .portfolio-bg [class*="bg-gray-100"] a {
  color: rgba(17,24,39,1) !important;
}
`}</style>

        <div
          className=" bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-100 transition-colors duration-200"
          style={{
            backgroundImage: "url('https://pub-4fc6abf6ad7c45c78a8359ce90cde2eb.r2.dev/display_images/display26204dbe82f231509731c7e10e8620a8.jpg')",
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
            backgroundAttachment: 'fixed',
          }}
        >
        <Navbar dark={dark} onToggleDark={() => setDark((d) => !d)} links={navLinks} />
        <main id="content">{children}</main>
        <Footer />
      </div>
    </>
    </div>
  )
}

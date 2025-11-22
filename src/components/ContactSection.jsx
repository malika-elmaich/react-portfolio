import React from 'react'

export default function ContactSection() {
  return (
    <section id="contact" className="contact-section py-12">
      <div className="container">
        <h2 className="section-title text-2xl font-bold mb-4">Contact</h2>

        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <p className="text-White-900 dark:text-gray-300">Your next project deserves exceptional execution. Let's discuss how my skillscan help you achieve outstanding results.</p>
            <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-2 mt-4">
              <li><strong>Email:</strong> <a className="text-indigo-600" href="mailto:malikaelmaich@gmail.com">malikaelmaich@gmail.com</a></li>
              <li><strong>Phone:</strong> <a className="text-indigo-600" href="tel:+212702003769" aria-label="Call +212 702 003769">+212 702-003769</a></li>
            </ul>
          </div>

          <form onSubmit={(e) => e.preventDefault()} className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm ring-1 ring-black/5 dark:ring-white/5" aria-label="Contact form">
            <div className="grid gap-4">
              <label className="text-sm">
                <div className="mb-1 text-gray-700 dark:text-gray-200">Name</div>
                <input name="name" required className="w-full px-3 py-2 rounded-md border border-gray-200 dark:border-gray-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="Your name" />
              </label>

              <label className="text-sm">
                <div className="mb-1 text-gray-700 dark:text-gray-200">Email</div>
                <input type="email" name="email" required className="w-full px-3 py-2 rounded-md border border-gray-200 dark:border-gray-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="you@email.com" />
              </label>

              <label className="text-sm">
                <div className="mb-1 text-gray-700 dark:text-gray-200">Message</div>
                <textarea name="message" required rows={4} className="w-full px-3 py-2 rounded-md border border-gray-200 dark:border-gray-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="Tell me about your project..." />
              </label>

              <div className="pt-2">
                <button type="submit" className="inline-flex items-center px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-md">Send message</button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}

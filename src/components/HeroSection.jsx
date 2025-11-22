import React from 'react'
import GradientText from './GradientText'

export default function HeroSection({ name = 'Your Name', title = 'Frontend Developer', subtitle = '', cta = null }) {
  return (
    <section id="hero" className="hero-section py-12">
      <div className="container grid md:grid-cols-2 gap-10 items-center">
        <div>
          <p className="font-bold mb-4 text-xl md:text-2xl"
  style={{
    background: "linear-gradient(45deg,#40ffaa,#4079ff)",
    WebkitBackgroundClip: "text-#4079ff",
    WebkitTextFillColor: "transparent"
  }}
>
  Hi, I'm</p>
          <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight mb-4">
            <GradientText colors={["#40ffaa", "#4079ff", "#40ffaa"]} animationSpeed={10}>{name}</GradientText>
          </h1>
          <p className="text-lg text-white-600 dark:text-gray-300 mb-6">{title}</p>
          {subtitle && <p className="text-white-600 dark:text-white-400 mb-6">{subtitle}</p>}

          <div className="flex flex-wrap gap-3">
            <a href="#projects" className="inline-flex items-center px-5 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-md shadow">View Projects</a>
            <a href="#contact" className="inline-flex items-center px-5 py-3 border border-gray-200 dark:border-gray-700 rounded-md hover:bg-gray-50 dark:hover:bg-gray-800">Contact</a>
          </div>
        </div>

        <div className="flex justify-center md:justify-end">
          <div className="w-72 h-72 rounded-2xl overflow-hidden shadow-lg ring-1 ring-black/5 dark:ring-white/5">
            <img src="https://malika-elmaich.vercel.app/profile2.png" alt="Profile" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>
    </section>
  )
}

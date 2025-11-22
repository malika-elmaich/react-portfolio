import React, { useMemo } from 'react'

export default function GradientText({
  colors = ['#40ffaa', '#4079ff', '#40ffaa'],
  animationSpeed = 3,
  showBorder = false,
  className = '',
  children,
}) {
  const id = useMemo(() => 'gt_' + Math.random().toString(36).slice(2, 9), [])

  const gradient = `linear-gradient(90deg, ${colors.join(', ')})`

  const style = {
    display: 'inline-block',
    backgroundImage: gradient,
    backgroundSize: `${Math.max(200, colors.length * 200)}% 100%`,
    WebkitBackgroundClip: 'text',
    backgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    animation: `${id}_move ${animationSpeed}s linear infinite`,
    border: showBorder ? '1px solid rgba(255,255,255,0.12)' : undefined,
    padding: showBorder ? '0.12rem 0.4rem' : undefined,
    borderRadius: showBorder ? '6px' : undefined,
  }

  const keyframes = `@keyframes ${id}_move {\n  0% { background-position: 0% 50%; }\n  50% { background-position: 100% 50%; }\n  100% { background-position: 0% 50%; }\n}`

  return (
    <>
      <style>{keyframes}</style>
      <span className={className} style={style}>
        {children}
      </span>
    </>
  )
}

'use client'

export default function SectionLabel({ children, className = '' }) {
  return (
    <span className={`text-xs tracking-[0.08em] uppercase text-text-muted font-primary ${className}`}>
      {children}
    </span>
  )
}

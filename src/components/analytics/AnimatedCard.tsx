import type { ReactNode } from 'react'

interface AnimatedCardProps {
  children: ReactNode
  delay?: number // milliseconds
  className?: string
}

const AnimatedCard = ({ children, delay = 0, className = '' }: AnimatedCardProps) => {
  return (
    <div
      className={`animate-fade-in-up ${className}`}
      style={{ opacity: 0, animationDelay: `${delay}ms` }}
    >
      {children}
    </div>
  )
}

export default AnimatedCard

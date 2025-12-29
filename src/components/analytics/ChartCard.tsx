import type { ReactNode } from 'react'

interface ChartCardProps {
  children: ReactNode
  className?: string
}

const ChartCard = ({ children, className = '' }: ChartCardProps) => {
  return (
    <div className={`glass card-shadow rounded-xl bg-dark-200/50 p-6 ${className}`}>
      {children}
    </div>
  )
}

export default ChartCard

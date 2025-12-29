import { Minus, TrendingDown, TrendingUp } from 'lucide-react'
import type { MetricCardProps } from './types'

const MetricCard = ({ title, value, change, trend = 'neutral', unit = '' }: MetricCardProps) => {
  const getTrendIcon = () => {
    switch (trend) {
      case 'up':
        return <TrendingUp className='h-4 w-4' />
      case 'down':
        return <TrendingDown className='h-4 w-4' />
      default:
        return <Minus className='h-4 w-4' />
    }
  }

  const getTrendColor = () => {
    switch (trend) {
      case 'up':
        return 'text-primary'
      case 'down':
        return 'text-destructive'
      default:
        return 'text-light-200'
    }
  }

  const getChangeBackgroundColor = () => {
    switch (trend) {
      case 'up':
        return 'bg-primary/10'
      case 'down':
        return 'bg-destructive/10'
      default:
        return 'bg-dark-200/50'
    }
  }

  return (
    <div className='group relative overflow-hidden rounded-xl border border-dark-200/50 bg-dark-100/30 p-6 transition-all hover:border-primary/30 hover:shadow-lg'>
      {/* Subtle accent line */}
      <div className='absolute left-0 top-0 h-full w-1 bg-linear-to-b from-primary to-blue opacity-0 transition-opacity group-hover:opacity-100' />

      <div className='flex flex-col gap-2'>
        <h3 className='text-xs font-medium uppercase tracking-wider text-light-200'>{title}</h3>

        <div className='flex items-baseline gap-2'>
          <p className='text-3xl font-semibold tracking-tight tabular-nums text-gradient'>
            {value}
          </p>
          {unit && <span className='text-sm text-light-200'>{unit}</span>}
        </div>

        {change !== undefined && (
          <div className='flex items-center gap-1.5'>
            <span
              className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium ${getTrendColor()} ${getChangeBackgroundColor()}`}
            >
              {getTrendIcon()}
              {Math.abs(change)}%
            </span>
            <span className='text-xs text-light-200'>vs last period</span>
          </div>
        )}
      </div>
    </div>
  )
}

export default MetricCard

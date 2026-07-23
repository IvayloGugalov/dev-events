import React, { useState, useEffect } from 'react'
import { Clock, Calendar } from 'lucide-react'

interface CountdownTimerProps {
  eventDate: string
  eventTime: string
  className?: string
  compact?: boolean
}

interface TimeRemaining {
  days: number
  hours: number
  minutes: number
  seconds: number
  isPast: boolean
}

function calculateTimeRemaining(date: string, time: string): TimeRemaining {
  // Parse date and time
  const [year, month, day] = date.split('-').map(Number)
  const [eventHours, eventMinutes] = time.split(':').map(Number)

  // Create target date (using local time)
  const target = new Date(year, month - 1, day, eventHours, eventMinutes, 0)
  const now = new Date()
  const diff = target.getTime() - now.getTime()

  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true }
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24))
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
  const seconds = Math.floor((diff % (1000 * 60)) / 1000)

  return { days, hours, minutes, seconds, isPast: false }
}

export const CountdownTimer: React.FC<CountdownTimerProps> = ({
  eventDate,
  eventTime,
  className = '',
  compact = false,
}) => {
  const [timeRemaining, setTimeRemaining] = useState<TimeRemaining>(() =>
    calculateTimeRemaining(eventDate, eventTime),
  )

  // Update countdown every second
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeRemaining(calculateTimeRemaining(eventDate, eventTime))
    }, 1000)

    return () => clearInterval(timer)
  }, [eventDate, eventTime])

  // Time units array
  const timeUnits = [
    { value: timeRemaining.days, label: 'days' },
    { value: timeRemaining.hours, label: 'hrs' },
    { value: timeRemaining.minutes, label: 'min' },
    { value: timeRemaining.seconds, label: 'sec' },
  ]

  // Format for compact display
  if (compact) {
    if (timeRemaining.isPast) {
      return null
    }

    const parts: string[] = []
    if (timeRemaining.days > 0) parts.push(`${timeRemaining.days}d`)
    if (timeRemaining.hours > 0) parts.push(`${timeRemaining.hours}h`)
    if (timeRemaining.minutes > 0) parts.push(`${timeRemaining.minutes}m`)

    return (
      <div className={`flex items-center gap-2 text-primary ${className}`}>
        <Clock className="w-4 h-4" />
        <span className="text-sm font-medium">{parts.join(' ')} left</span>
      </div>
    )
  }

  // Full display
  if (timeRemaining.isPast) {
    return (
      <div
        className={`flex items-center gap-2 px-4 py-2 bg-destructive/10 rounded-full border border-destructive/20 ${className}`}
      >
        <Calendar className="w-4 h-4 text-destructive" />
        <span className="text-sm font-medium text-destructive">Event has passed</span>
      </div>
    )
  }

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {timeUnits.map(({ value, label }) => (
        <div
          key={label}
          className="relative flex flex-col items-center justify-center min-w-[60px] px-3 py-2 bg-dark-200/50 backdrop-blur-sm rounded-lg border border-primary/20 overflow-hidden group"
        >
          {/* Animated background gradient */}
          <div className="absolute inset-0 bg-gradient-to-b from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

          {/* Pulse effect for seconds */}
          {label === 'sec' && (
            <div
              className="absolute inset-0 bg-primary/5 animate-pulse"
              style={{ animationDuration: '1s' }}
            />
          )}

          <span className="relative text-2xl font-bold text-primary tabular-nums">
            {String(value).padStart(2, '0')}
          </span>
          <span className="relative text-xs uppercase tracking-wider text-light-200">
            {label}
          </span>
        </div>
      ))}
    </div>
  )
}

export default CountdownTimer

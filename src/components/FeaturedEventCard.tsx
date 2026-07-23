import React, { useState, useEffect } from 'react'
import { Link } from '@tanstack/react-router'
import { MapPin, Calendar, Clock, Users, ArrowRight } from 'lucide-react'
import { CountdownTimer } from './CountdownTimer'

interface Props {
  title: string
  image: string
  slug: string
  location: string
  date: string
  time: string
  description?: string
  mode?: 'online' | 'offline' | 'hybrid'
}

const FeaturedEventCard = ({
  title,
  image,
  slug,
  location,
  date,
  time,
  description,
  mode = 'offline',
}: Props) => {
  const [imageError, setImageError] = useState(false)
  const [isHovered, setIsHovered] = useState(false)

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const getModeBadge = () => {
    switch (mode) {
      case 'online':
        return { label: 'Online', color: 'from-blue-500/20 to-cyan-500/20 border-blue-500/30' }
      case 'hybrid':
        return { label: 'Hybrid', color: 'from-purple-500/20 to-pink-500/20 border-purple-500/30' }
      default:
        return { label: 'In-Person', color: 'from-green-500/20 to-emerald-500/20 border-green-500/30' }
    }
  }

  const modeBadge = getModeBadge()

  return (
    <Link
      to={`/events/$slug`}
      params={{ slug }}
      onClick={handleScrollToTop}
      className="group block"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative flex flex-col gap-5 p-5 rounded-3xl bg-dark-200/30 border border-primary/10 backdrop-blur-sm hover:border-primary/30 transition-all duration-500 overflow-hidden">
        {/* Hover gradient effect */}
        <div
          className={`absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 transition-opacity duration-500 ${
            isHovered ? 'opacity-100' : ''
          }`}
        />

        {/* Image */}
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
          {!imageError ? (
            <img
              src={image}
              alt={title}
              onError={() => setImageError(true)}
              className={`w-full h-full object-cover transition-transform duration-700 ${
                isHovered ? 'scale-110' : 'scale-100'
              }`}
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-dark-200 to-dark-100 flex items-center justify-center">
              <Calendar className="w-12 h-12 text-light-200" />
            </div>
          )}

          {/* Mode badge overlay */}
          <div
            className={`absolute top-3 left-3 px-3 py-1 rounded-full bg-gradient-to-r ${modeBadge.color} border backdrop-blur-sm`}
          >
            <span className="text-xs font-semibold text-white">{modeBadge.label}</span>
          </div>
        </div>

        {/* Content */}
        <div className="relative space-y-4">
          {/* Countdown Timer */}
          <div className="flex justify-center">
            <CountdownTimer eventDate={date} eventTime={time} />
          </div>

          {/* Title */}
          <h3 className="text-xl font-bold line-clamp-2 group-hover:text-primary transition-colors duration-300">
            {title}
          </h3>

          {/* Description snippet */}
          {description && (
            <p className="text-sm text-light-200 line-clamp-2">{description}</p>
          )}

          {/* Meta info */}
          <div className="flex flex-wrap gap-4 text-sm text-light-200">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-primary" />
              <span>{location}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-primary" />
              <span>{date}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-primary" />
              <span>{time}</span>
            </div>
          </div>

          {/* CTA */}
          <div className="flex items-center justify-between pt-2">
            <span className="text-sm text-light-200 group-hover:text-primary transition-colors duration-300">
              View details
            </span>
            <div
              className={`p-2 rounded-full bg-primary/10 group-hover:bg-primary transition-all duration-300 ${
                isHovered ? 'translate-x-1' : 'translate-x-0'
              }`}
            >
              <ArrowRight className="w-4 h-4 text-primary group-hover:text-white" />
            </div>
          </div>
        </div>
      </div>
    </Link>
  )
}

export default FeaturedEventCard

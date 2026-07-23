import React, { useRef, useState, useEffect } from 'react'
import { ChevronLeft, ChevronRight, Hash } from 'lucide-react'
import { useNavigate } from '@tanstack/react-router'

interface Category {
  name: string
  eventCount?: number
}

interface CategoryCarouselProps {
  categories: Category[]
  className?: string
}

export const CategoryCarousel: React.FC<CategoryCarouselProps> = ({
  categories,
  className = '',
}) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const navigate = useNavigate()
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)
  const [isDragging, setIsDragging] = useState(false)
  const [startX, setStartX] = useState(0)
  const [scrollLeft, setScrollLeft] = useState(0)

  // Check scroll position
  const checkScroll = () => {
    const container = scrollContainerRef.current
    if (!container) return

    setCanScrollLeft(container.scrollLeft > 0)
    setCanScrollRight(
      container.scrollLeft < container.scrollWidth - container.clientWidth - 1,
    )
  }

  // Scroll handler
  const scroll = (direction: 'left' | 'right') => {
    const container = scrollContainerRef.current
    if (!container) return

    const scrollAmount = container.clientWidth * 0.7
    container.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    })
  }

  // Handle category click
  const handleCategoryClick = (category: string) => {
    navigate({ to: '/events', search: { category } })
  }

  // Mouse drag handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true)
    setStartX(e.pageX - (scrollContainerRef.current?.scrollLeft || 0))
    setScrollLeft(scrollContainerRef.current?.scrollLeft || 0)
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return
    e.preventDefault()
    const x = e.pageX - startX
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollLeft = scrollLeft - x
    }
  }

  const handleMouseUp = () => {
    setIsDragging(false)
  }

  const handleMouseLeave = () => {
    setIsDragging(false)
  }

  // Check scroll on mount and resize
  useEffect(() => {
    const container = scrollContainerRef.current
    if (!container) return

    checkScroll()

    container.addEventListener('scroll', checkScroll)
    window.addEventListener('resize', checkScroll)

    return () => {
      container.removeEventListener('scroll', checkScroll)
      window.removeEventListener('resize', checkScroll)
    }
  }, [categories.length])

  // Category colors for visual variety
  const getCategoryColor = (index: number) => {
    const colors = [
      'from-blue-500/20 to-cyan-500/20 border-blue-500/30',
      'from-purple-500/20 to-pink-500/20 border-purple-500/30',
      'from-green-500/20 to-emerald-500/20 border-green-500/30',
      'from-orange-500/20 to-yellow-500/20 border-orange-500/30',
      'from-red-500/20 to-rose-500/20 border-red-500/30',
      'from-indigo-500/20 to-violet-500/20 border-indigo-500/30',
      'from-teal-500/20 to-cyan-500/20 border-teal-500/30',
      'from-amber-500/20 to-orange-500/20 border-amber-500/30',
    ]
    return colors[index % colors.length]
  }

  return (
    <div className={`relative ${className}`}>
      {/* Carousel Container */}
      <div
        ref={scrollContainerRef}
        className="flex gap-4 overflow-x-auto scrollbar-hide scroll-smooth py-4 px-1 select-none"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseLeave}
      >
        {categories.map((category, index) => (
          <button
            key={category.name}
            onClick={() => handleCategoryClick(category.name)}
            className={`
              flex-shrink-0 flex items-center gap-3 px-6 py-4 rounded-2xl
              bg-gradient-to-br ${getCategoryColor(index)}
              border backdrop-blur-sm
              hover:scale-105 hover:shadow-lg
              active:scale-95
              transition-all duration-300
              group cursor-pointer
              ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}
            `}
          >
            <Hash
              className={`w-5 h-5 transition-colors duration-300 ${
                index % 2 === 0 ? 'text-blue-400' : 'text-purple-400'
              }`}
            />
            <div className="flex flex-col items-start">
              <span className="text-lg font-semibold text-foreground capitalize">
                {category.name}
              </span>
              {category.eventCount !== undefined && (
                <span className="text-xs text-light-200">
                  {category.eventCount} {category.eventCount === 1 ? 'event' : 'events'}
                </span>
              )}
            </div>
          </button>
        ))}
      </div>

      {/* Scroll Buttons */}
      {canScrollLeft && (
        <button
          onClick={() => scroll('left')}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full bg-dark-200/80 backdrop-blur-sm border border-primary/30 hover:bg-primary/20 transition-all duration-300 shadow-lg"
          aria-label="Scroll left"
        >
          <ChevronLeft className="w-5 h-5 text-primary" />
        </button>
      )}

      {canScrollRight && (
        <button
          onClick={() => scroll('right')}
          className="absolute right-0 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full bg-dark-200/80 backdrop-blur-sm border border-primary/30 hover:bg-primary/20 transition-all duration-300 shadow-lg"
          aria-label="Scroll right"
        >
          <ChevronRight className="w-5 h-5 text-primary" />
        </button>
      )}

      {/* Fade gradients for visual cue */}
      <div
        className={`absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-background to-transparent pointer-events-none transition-opacity duration-300 ${
          canScrollLeft ? 'opacity-100' : 'opacity-0'
        }`}
      />
      <div
        className={`absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-background to-transparent pointer-events-none transition-opacity duration-300 ${
          canScrollRight ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  )
}

export default CategoryCarousel

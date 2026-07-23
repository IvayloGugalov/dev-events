import { useNavigate } from '@tanstack/react-router'
import { Search, X } from 'lucide-react'
import React, { useEffect, useRef, useState } from 'react'
import { Button } from './ui/button'

interface SearchBarProps {
  placeholder?: string
  className?: string
}

export const SearchBar: React.FC<SearchBarProps> = ({
  placeholder = 'Search events...',
  className = '',
}) => {
  const [query, setQuery] = useState('')
  const [isFocused, setIsFocused] = useState(false)
  const navigate = useNavigate()
  const debounceRef = useRef<NodeJS.Timeout>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  // Handle input change
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setQuery(value)

    if (debounceRef.current) {
      clearTimeout(debounceRef.current)
    }

    debounceRef.current = setTimeout(() => {
      if (value.trim()) {
        navigate({ to: '/events', search: { q: value } })
      }
    }, 400)
  }

  // Handle clear
  const handleClear = () => {
    setQuery('')
    inputRef.current?.focus()
  }

  // Handle keydown
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && query.trim()) {
      navigate({ to: '/events', search: { q: query } })
    }
  }

  // Cleanup debounce on unmount
  useEffect(() => {
    return () => {
      if (debounceRef.current) {
        clearTimeout(debounceRef.current)
      }
    }
  }, [])

  return (
    <div
      className={`relative w-full max-w-2xl mx-auto transition-all duration-300 ${
        isFocused ? 'scale-[1.02]' : 'scale-100'
      } ${className}`}
    >
      <div
        className={`relative flex items-center bg-dark-200/50 border-2 rounded-full overflow-hidden transition-all duration-300 backdrop-blur-sm ${
          isFocused
            ? 'border-primary shadow-[0_0_30px_rgba(89,222,202,0.3)]'
            : 'border-dark-100 hover:border-primary/50'
        }`}
      >
        <Search
          className={`w-5 h-5 ml-5 transition-colors duration-300 ${
            isFocused ? 'text-primary' : 'text-light-200'
          }`}
        />

        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder={placeholder}
          className="flex-1 bg-transparent px-4 py-4 text-foreground placeholder:text-light-200 outline-none"
        />

        {query && (
          <Button
            onClick={handleClear}
            className="mr-3 p-1 rounded-full hover:bg-primary/20 transition-colors duration-200"
            aria-label="Clear search"
          >
            <X className="w-5 h-5 text-light-200 hover:text-primary transition-colors" />
          </Button>
        )}
      </div>

      {/* Animated focus ring */}
      <div
        className={`absolute inset-0 rounded-full bg-primary/5 blur-xl transition-opacity duration-300 -z-10 ${
          isFocused ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  )
}

export default SearchBar

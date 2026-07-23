import React, { useState } from 'react'
import { Mail, Send, CheckCircle, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

interface NewsletterSignupProps {
  className?: string
}

export const NewsletterSignup: React.FC<NewsletterSignupProps> = ({ className = '' }) => {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!email.trim()) {
      setStatus('error')
      setMessage('Please enter your email address')
      return
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      setStatus('error')
      setMessage('Please enter a valid email address')
      return
    }

    setStatus('loading')

    // Simulate API call
    setTimeout(() => {
      setStatus('success')
      setMessage('You\'re in! Get ready for awesome dev events.')
      setEmail('')
    }, 1000)
  }

  const resetStatus = () => {
    if (status === 'success') {
      setStatus('idle')
      setMessage('')
    }
  }

  return (
    <div
      className={`relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary/10 via-purple-500/10 to-blue-500/10 border border-primary/20 backdrop-blur-sm ${className}`}
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-primary/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-purple-500/20 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="relative px-8 py-12 md:px-12 md:py-16">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          {/* Icon */}
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/20 to-purple-500/20 border border-primary/30">
            <Sparkles className="w-8 h-8 text-primary" />
          </div>

          {/* Heading */}
          <div className="space-y-3">
            <h3 className="text-3xl md:text-4xl font-bold text-gradient">
              Never Miss an Event
            </h3>
            <p className="text-light-100 text-lg max-w-xl mx-auto">
              Get weekly updates on the best hackathons, meetups, and conferences in your
              inbox. No spam, just opportunities.
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="max-w-md mx-auto space-y-4">
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-light-200" />
                <Input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value)
                    resetStatus()
                  }}
                  placeholder="Enter your email"
                  disabled={status === 'loading' || status === 'success'}
                  className="pl-10 h-12 bg-dark-200/50 border-primary/20 text-foreground placeholder:text-light-200 focus:border-primary focus:ring-primary/20"
                />
              </div>
              <Button
                type="submit"
                disabled={status === 'loading' || status === 'success'}
                size="lg"
                className="h-12 px-6 bg-gradient-to-r from-primary to-blue-500 hover:from-primary/90 hover:to-blue-500/90 text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
              >
                {status === 'loading' ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>Joining...</span>
                  </>
                ) : status === 'success' ? (
                  <>
                    <CheckCircle className="w-5 h-5" />
                    <span>Joined!</span>
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    <span>Subscribe</span>
                  </>
                )}
              </Button>
            </div>

            {/* Status Messages */}
            {message && (
              <div
                className={`text-sm font-medium animate-fade-in-up ${
                  status === 'error' ? 'text-destructive' : 'text-primary'
                }`}
              >
                {message}
              </div>
            )}

            {/* Privacy note */}
            <p className="text-xs text-light-200 mt-4">
              By subscribing, you agree to receive email updates. You can unsubscribe at
              any time.
            </p>
          </form>
        </div>
      </div>
    </div>
  )
}

export default NewsletterSignup

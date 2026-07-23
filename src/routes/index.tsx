import { useSuspenseQuery } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'
import { Sparkles, TrendingUp } from 'lucide-react'
import SearchBar from '@/components/SearchBar'
import CategoryCarousel from '@/components/CategoryCarousel'
import NewsletterSignup from '@/components/NewsletterSignup'
import FeaturedEventCard from '@/components/FeaturedEventCard'
import { orpc } from '@/orpc/client'

export const Route = createFileRoute('/')({
  loader: async ({ context }) => {
    await Promise.all([
      context.queryClient.ensureQueryData(orpc.events.getAllEvents.queryOptions()),
      context.queryClient.ensureQueryData(orpc.tags.getAllTags.queryOptions()),
    ])
  },
  component: App,
})

function App() {
  const { data: events } = useSuspenseQuery(orpc.events.getAllEvents.queryOptions())
  const { data: tags } = useSuspenseQuery(orpc.tags.getAllTags.queryOptions())

  // Get upcoming events (sorted by date - for now, just take first 6)
  const featuredEvents = events.slice(0, 6)

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-16 md:py-24">
        {/* Background effects */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000" />
        </div>

        <div className="relative space-y-8 animate-fade-in-up">
          {/* Welcome badge */}
          <div className="flex justify-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full border border-primary/20 animate-scale-in delay-100">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">Welcome to DevEvent</span>
            </div>
          </div>

          {/* Heading */}
          <h1 className="text-center animate-fade-in-up delay-200">
            The Hub for Every Dev <br /> Event You Can't Miss
          </h1>

          {/* Subtitle */}
          <p className="text-light-100 text-lg max-sm:text-sm text-center max-w-2xl mx-auto animate-fade-in-up delay-300">
            Hackathons, Meetups, and Conferences, All in One Place
          </p>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto pt-4 animate-fade-in-up delay-400">
            <SearchBar placeholder="Search for events, topics, or keywords..." />
          </div>
        </div>
      </section>

      {/* Categories Carousel */}
      <section className="py-12 space-y-6 animate-fade-in-up delay-500">
        <div className="flex items-center gap-3">
          <TrendingUp className="w-6 h-6 text-primary" />
          <h3>Browse by Category</h3>
        </div>

        <CategoryCarousel
          categories={tags.map((tag) => ({ name: tag.name, eventCount: tag.eventCount }))}
        />
      </section>

      {/* Featured Events */}
      <main className="py-12 space-y-8 animate-fade-in-up delay-600">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Sparkles className="w-6 h-6 text-primary" />
            <h3>Featured Events</h3>
          </div>
        </div>

        {featuredEvents.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredEvents.map((event, index) => (
              <div
                key={event.slug}
                className="animate-fade-in-up"
                style={{ animationDelay: `${700 + index * 100}ms` }}
              >
                <FeaturedEventCard {...event} />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 text-light-200">
            <p>No events available at the moment. Check back soon!</p>
          </div>
        )}
      </main>

      {/* Newsletter Signup */}
      <section className="py-12 animate-fade-in-up delay-1000">
        <NewsletterSignup />
      </section>
    </div>
  )
}

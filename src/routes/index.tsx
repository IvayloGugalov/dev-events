import { useSuspenseQuery } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'
import { Sparkles } from 'lucide-react'
import EventCard from '@/components/EventCard'
import ExploreBtn from '@/components/ExploreBtn'
import { orpc } from '@/orpc/client'

export const Route = createFileRoute('/')({
  loader: async ({ context }) => {
    await context.queryClient.ensureQueryData(orpc.events.getAllEvents.queryOptions())
  },
  component: App,
})

function App() {
  const { data: events } = useSuspenseQuery(orpc.events.getAllEvents.queryOptions())

  return (
    <div className='min-h-screen'>
      <section className='space-y-4'>
        <h1 className='text-center'>
          The Hub for Every Dev <br /> Event You Can't Miss
        </h1>

        <div className='flex mx-auto items-center gap-2 px-4 py-2 bg-primary/10 rounded-full border border-primary/20 w-fit'>
          <Sparkles className='w-4 h-4 text-primary' />
          <span className='text-sm font-medium text-primary'>Welcome to DevEvent</span>
        </div>
        <p className='text-light-100 text-lg max-sm:text-sm text-center'>
          Hackathons, Meetups, and Conferences, All in One Place
        </p>
      </section>

      <ExploreBtn />

      <main>
        <div className='space-y-7'>
          <h3>Featured Events</h3>

          <div className='grid md:grid-cols-3 gap-10 sm:grid-cols-2 grid-cols-1'>
            {events.length > 0 &&
              events.map((event) => (
                <div key={event.title}>
                  <EventCard {...event} />
                </div>
              ))}
          </div>
        </div>
      </main>
    </div>
  )
}

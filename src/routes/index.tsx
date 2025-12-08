import { useSuspenseQuery } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'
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
      <section>
        <h1>
          The Hub for Every Dev <br /> Event You Can't Miss
        </h1>
        <p className='text-light-100 text-lg max-sm:text-sm text-center mt-5'>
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

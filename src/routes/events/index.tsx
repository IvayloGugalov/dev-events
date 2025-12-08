import { useSuspenseQuery } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'
import EventCard from '@/components/EventCard'
import { orpc } from '@/orpc/client'

export const Route = createFileRoute('/events/')({
  loader: async ({ context }) => {
    await context.queryClient.ensureQueryData(orpc.events.getAllEvents.queryOptions())
  },
  component: EventsPage,
})

function EventsPage() {
  const { data: events } = useSuspenseQuery(orpc.events.getAllEvents.queryOptions())

  return (
    <div className='min-h-screen container mx-auto px-4 py-8'>
      <div className='space-y-8'>
        <div>
          <h1 className='text-3xl font-bold mb-4'>All Events</h1>
          <p className='text-light-100 text-lg'>
            Discover and join upcoming developer events
          </p>
        </div>

        <div className='grid md:grid-cols-3 gap-10 sm:grid-cols-2 grid-cols-1'>
          {events.length > 0 &&
            events.map((event) => (
              <div key={event.title}>
                <EventCard {...event} />
              </div>
            ))}
        </div>

        {events.length === 0 && (
          <div className='text-center py-12'>
            <p className='text-light-100 text-lg'>No events found.</p>
          </div>
        )}
      </div>
    </div>
  )
}
import { useQuery } from '@tanstack/react-query'
import BookEvent from '@/components/BookEvent'
import EventCard from '@/components/EventCard'
import { orpc } from '@/orpc/client'

const EventDetailItem = ({ icon, alt, label }: { icon: string; alt: string; label: string }) => (
  <div className='flex flex-row gap-2 items-center'>
    <img src={icon} alt={alt} width={17} height={17} />
    <P>{label}</P>
  </div>
)

const Head2 = ({ children }: { children: string }) => (
  <h2 className='font-schibsted-grotesk text-2xl font-bold'>{children}</h2>
)

const P = ({ children }: { children: string }) => (
  <p className='text-light-100 text-lg max-sm:text-sm'>{children}</p>
)


const EventAgenda = ({ agendaItems }: { agendaItems: string[] }) => (
  <div className='flex flex-col gap-2'>
    <Head2>Agenda</Head2>
    <ul>
      {agendaItems.map((item) => (
        <li className='text-light-100 text-lg max-sm:text-sm' key={item}>
          {item}
        </li>
      ))}
    </ul>
  </div>
)

const EventTags = ({ tags }: { tags: string[] }) => (
  <div className='flex flex-row gap-1.5 flex-wrap'>
    {tags.map((tag) => (
      <div className='bg-dark-100 text-light-100 text-xs rounded-[6px] px-5 py-2' key={tag}>
        {tag}
      </div>
    ))}
  </div>
)

const EventDetails = ({ slug }: { slug: string }) => {
  const { data: event } = useQuery(
    orpc.events.getEventBySlug.queryOptions({
      input: { slug },
    }),
  )

  const { data: similarEvents } = useQuery(
    orpc.events.getSimilarEventsBySlug.queryOptions({
      input: { slug },
    }),
  )

  if (!event) {
    return 'not found'
  }

  const {
    description,
    image,
    overview,
    date,
    time,
    location,
    mode,
    agenda,
    audience,
    tags,
    organizer,
  } = event

  const bookings = 10

  return (
    <section className='min-h-screen p-4'>
      <div className='flex w-2/3 flex-col items-start gap-4 max-lg:w-full mb-10'>
        <h1>Event Description</h1>
        <P>{description}</P>
      </div>

      <div className='flex w-full flex-col lg:flex-row gap-12 items-start mt-12 max-lg:items-center'>
        {/*    Left Side - Event Content */}
        <div className='flex flex-2 flex-col gap-8 max-lg:w-full'>
          <img
            src={image}
            alt='Event Banner'
            width={800}
            height={800}
            className=' max-h-[457px] w-full rounded-lg object-cover'
          />

          <section className='flex-col-gap-2'>
            <Head2>Overview</Head2>
            <P>{overview}</P>
          </section>

          <section className='flex-col-gap-2'>
            <Head2>Event Details</Head2>

            <EventDetailItem icon='/icons/calendar.svg' alt='calendar' label={date} />
            <EventDetailItem icon='/icons/clock.svg' alt='clock' label={time} />
            <EventDetailItem icon='/icons/pin.svg' alt='pin' label={location} />
            <EventDetailItem icon='/icons/mode.svg' alt='mode' label={mode} />
            <EventDetailItem icon='/icons/audience.svg' alt='audience' label={audience} />
          </section>

          <EventAgenda agendaItems={agenda as string[]} />

          <section className='flex-col-gap-2'>
            <Head2>About the Organizer</Head2>
            <P>{organizer}</P>
          </section>

          <EventTags tags={tags} />
        </div>

        {/*    Right Side - Booking Form */}
        <aside className='flex-1 w-full p-4 border-l border-gray-700'>
          <div className='bg-dark-100 border-dark-200 card-shadow flex w-full flex-col gap-6 rounded-[10px] border px-5 py-6'>
            <Head2>Book Your Spot</Head2>
            {bookings > 0 ? (
              <p className='text-sm'>Join {bookings} people who have already booked their spot!</p>
            ) : (
              <p className='text-sm'>Be the first to book your spot!</p>
            )}

            <BookEvent eventId={event.id} slug={event.slug} />
          </div>
        </aside>
      </div>

      <div className='flex w-full flex-col gap-4 pt-20'>
        <Head2>Similar Events</Head2>
        <div className='grid md:grid-cols-3 gap-10 sm:grid-cols-2 grid-cols-1'>
          {similarEvents &&
            similarEvents?.length > 0 &&
            similarEvents?.map((similarEvent) => (
              <EventCard key={similarEvent.title} {...similarEvent} />
            ))}
        </div>
      </div>
    </section>
  )
}
export default EventDetails

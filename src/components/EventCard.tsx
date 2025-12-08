import { Link } from '@tanstack/react-router'

interface Props {
  title: string
  image: string
  slug: string
  location: string
  date: string
  time: string
}

const EventCard = ({ title, image, slug, location, date, time }: Props) => {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <Link
      to={`/events/$slug`}
      params={{ slug: slug }}
      id={slug}
      onClick={handleScrollToTop}
      className='flex flex-col gap-3'
    >
      <img
        src={image}
        alt={title}
        width={410}
        height={300}
        className='h-[300px] w-full rounded-lg object-cover'
      />

      <div className='flex flex-row gap-2'>
        <img src='/icons/pin.svg' alt='location' width={14} height={14} />
        <p>{location}</p>
      </div>

      <p className='text-[20px] font-semibold line-clamp-1'>{title}</p>

      <div className='text-light-200 flex flex-row flex-wrap items-center gap-4'>
        <div className='flex flex-row gap-2'>
          <img src='/icons/calendar.svg' alt='date' width={14} height={14} />
          <p className='text-light-200 text-sm font-light'>{date}</p>
        </div>
        <div className='flex flex-row gap-2'>
          <img src='/icons/clock.svg' alt='time' width={14} height={14} />
          <p className='text-light-200 text-sm font-light'>{time}</p>
        </div>
      </div>
    </Link>
  )
}

export default EventCard

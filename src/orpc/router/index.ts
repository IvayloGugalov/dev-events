import { createBooking } from './bookings'
import { createEvent, getAllEvents, getEventBySlug, getSimilarEventsBySlug } from './events'
import { getAnalytics, recordEventView } from './analytics'
import { getAllTags, getPopularTags } from './tags'

const router = {
  events: {
    createEvent,
    getAllEvents,
    getEventBySlug,
    getSimilarEventsBySlug,
  },
  bookings: {
    createBooking,
  },
  analytics: {
    getAnalytics,
    recordEventView,
  },
  tags: {
    getAllTags,
    getPopularTags,
  },
}

export default router

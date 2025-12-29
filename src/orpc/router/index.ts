import { createBooking } from './bookings'
import { createEvent, getAllEvents, getEventBySlug, getSimilarEventsBySlug } from './events'
import { getAnalytics, recordEventView } from './analytics'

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
}

export default router

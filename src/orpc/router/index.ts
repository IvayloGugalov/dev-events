import { createBooking } from './bookings'
import { createEvent, getAllEvents, getEventBySlug, getSimilarEventsBySlug } from './events'

const router = {
  events: {
    createEvent,
    getAllEvents,
    getEventBySlug,
    getSimilarEventsBySlug,
  },
  bookings: {
    createBooking,
  }
}

export default router

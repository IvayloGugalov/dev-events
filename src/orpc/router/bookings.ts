import { eq } from 'drizzle-orm'
import { db } from '@/db'
import { bookings, events, insertBookingSchema } from '@/db/schema'
import { publicProcedure } from '../root'

export const createBooking = publicProcedure
  .input(insertBookingSchema)
  .handler(async ({ input }) => {
    const event = await db.query.events.findFirst({
      where: eq(events.id, input.eventId),
    })

    if (!event) {
      throw new Error('Event not found')
    }

    try {
      const [newBooking] = await db
        .insert(bookings)
        .values({
          eventId: input.eventId,
          email: input.email,
        })
        .returning()

      return newBooking
    } catch (error) {
      if (error instanceof Error && error.message.includes('UNIQUE constraint failed')) {
        throw new Error('You have already booked this event')
      }
      throw error
    }
  })

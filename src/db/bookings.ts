import { sql } from 'drizzle-orm'
import { index, integer, sqliteTable, text, uniqueIndex } from 'drizzle-orm/sqlite-core'
import { createInsertSchema, createSelectSchema } from 'drizzle-zod'
import { z } from 'zod'
import { relations } from 'drizzle-orm'
import { events } from './events'
import { bookingTags } from './tags'

export const bookings = sqliteTable(
  'bookings',
  {
    id: integer('id', { mode: 'number' }).primaryKey({ autoIncrement: true }),

    eventId: integer('event_id')
      .notNull()
      .references(() => events.id, { onDelete: 'cascade' }),

    email: text('email').notNull(),

    createdAt: integer('created_at', { mode: 'timestamp' }).notNull().default(sql`(unixepoch())`),

    updatedAt: integer('updated_at', { mode: 'timestamp' }).notNull().default(sql`(unixepoch())`),
  },
  (table) => [
    index('event_id_idx').on(table.eventId),
    index('email_idx').on(table.email),
    index('event_date_idx').on(table.eventId, table.createdAt),
    uniqueIndex('uniq_event_email').on(table.eventId, table.email),
  ],
)

const emailRegex =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/

export const insertBookingSchema = createInsertSchema(bookings, {
  email: z.string().trim().toLowerCase().regex(emailRegex, 'Please provide a valid email address'),
  eventId: z.number({ error: 'Event ID is required' }),
}).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
})

export const bookingsRelations = relations(bookings, ({ one, many }) => ({
  event: one(events, {
    fields: [bookings.eventId],
    references: [events.id],
  }),
  bookingTags: many(bookingTags),
}))

export const selectBookingSchema = createSelectSchema(bookings)

export type Booking = typeof bookings.$inferSelect
export type NewBooking = typeof bookings.$inferInsert

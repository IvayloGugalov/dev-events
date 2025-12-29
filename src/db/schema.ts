import { relations } from 'drizzle-orm'
import { bookings } from './bookings'
import { events } from './events'
import { bookingTags, eventTags, tags } from './tags'
import { eventViews } from './views'

export * from './bookings'
export * from './events'
export * from './tags'
export * from './views'

export const eventsRelations = relations(events, ({ many }) => ({
  eventTags: many(eventTags),
  views: many(eventViews),
}))

export const bookingsRelations = relations(bookings, ({ one, many }) => ({
  event: one(events, {
    fields: [bookings.eventId],
    references: [events.id],
  }),
  bookingTags: many(bookingTags),
}))

export const tagsRelations = relations(tags, ({ many }) => ({
  eventTags: many(eventTags),
  bookingTags: many(bookingTags),
}))

export const eventTagsRelations = relations(eventTags, ({ one }) => ({
  event: one(events, {
    fields: [eventTags.eventId],
    references: [events.id],
  }),
  tag: one(tags, {
    fields: [eventTags.tagId],
    references: [tags.id],
  }),
}))

export const bookingTagsRelations = relations(bookingTags, ({ one }) => ({
  booking: one(bookings, {
    fields: [bookingTags.bookingId],
    references: [bookings.id],
  }),
  tag: one(tags, {
    fields: [bookingTags.tagId],
    references: [tags.id],
  }),
}))

export const eventViewsRelations = relations(eventViews, ({ one }) => ({
  event: one(events, {
    fields: [eventViews.eventId],
    references: [events.id],
  }),
}))

export const schemaRelations = {
  events: eventsRelations,
  bookings: bookingsRelations,
  tags: tagsRelations,
  eventTags: eventTagsRelations,
  bookingTags: bookingTagsRelations,
  eventViews: eventViewsRelations,
}

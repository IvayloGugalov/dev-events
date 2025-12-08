import { sql } from 'drizzle-orm'
import { integer, sqliteTable, text, uniqueIndex } from 'drizzle-orm/sqlite-core'
import { createInsertSchema, createSelectSchema } from 'drizzle-zod'
import { z } from 'zod'

import { bookings } from './bookings'
import { events } from './events'

export const tags = sqliteTable('tags', {
  id: integer('id', { mode: 'number' }).primaryKey({
    autoIncrement: true,
  }),
  name: text('name').unique().notNull(),
  createdAt: integer('created_at', { mode: 'timestamp' }).default(sql`(unixepoch())`),
})

export const eventTags = sqliteTable(
  'event_tags',
  {
    eventId: integer('event_id')
      .notNull()
      .references(() => events.id, { onDelete: 'cascade' }),
    tagId: integer('tag_id')
      .notNull()
      .references(() => tags.id, { onDelete: 'cascade' }),
  },
  (table) => [uniqueIndex('uniq_event_tag').on(table.eventId, table.tagId)],
)

export const bookingTags = sqliteTable(
  'booking_tags',
  {
    bookingId: integer('booking_id')
      .notNull()
      .references(() => bookings.id, { onDelete: 'cascade' }),
    tagId: integer('tag_id')
      .notNull()
      .references(() => tags.id, { onDelete: 'cascade' }),
  },
  (table) => [uniqueIndex('uniq_booking_tag').on(table.bookingId, table.tagId)],
)

export const insertTagSchema = createInsertSchema(tags, {
  name: z.string().min(1).max(50).trim().toLowerCase(),
}).omit({
  id: true,
  createdAt: true,
})

export const selectTagSchema = createSelectSchema(tags)

export type Tag = typeof tags.$inferSelect
export type NewTag = typeof tags.$inferInsert
export type InsertTagInput = z.infer<typeof insertTagSchema>
export type SelectTagOutput = z.infer<typeof selectTagSchema>

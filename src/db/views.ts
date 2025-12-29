import { sql } from 'drizzle-orm'
import { index, integer, sqliteTable, text, uniqueIndex } from 'drizzle-orm/sqlite-core'
import { events } from './events'

export const eventViews = sqliteTable(
  'event_views',
  {
    id: integer('id', { mode: 'number' }).primaryKey({ autoIncrement: true }),
    eventId: integer('event_id')
      .notNull()
      .references(() => events.id, { onDelete: 'cascade' }),
    viewDate: text('view_date').notNull(),
    views: integer('views').notNull().default(1),
    createdAt: integer('created_at', { mode: 'timestamp' }).default(sql`(unixepoch())`),
  },
  (table) => [
    index('event_view_date_idx').on(table.eventId, table.viewDate),
    uniqueIndex('uniq_event_date').on(table.eventId, table.viewDate),
  ],
)

export type EventView = typeof eventViews.$inferSelect
export type NewEventView = typeof eventViews.$inferInsert

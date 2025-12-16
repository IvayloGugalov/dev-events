import { sql } from 'drizzle-orm'
import { integer, sqliteTable, text } from 'drizzle-orm/sqlite-core'
import { createInsertSchema, createSelectSchema } from 'drizzle-zod'
import { z } from 'zod'

export const events = sqliteTable('events', {
  id: integer('id', { mode: 'number' }).primaryKey({
    autoIncrement: true,
  }),
  title: text('title').notNull(),
  slug: text('slug').unique().notNull(),
  description: text('description').notNull(),
  overview: text('overview').notNull(),
  image: text('image').notNull(),
  venue: text('venue').notNull(),
  location: text('location').notNull(),
  date: text('date').notNull(),
  time: text('time').notNull(),
  mode: text('mode').notNull(),
  audience: text('audience').notNull(),
  agenda: text('agenda', { mode: 'json' }).notNull(),
  organizer: text('organizer').notNull(),
  createdAt: integer('created_at', { mode: 'timestamp' }).default(sql`(unixepoch())`),
  updatedAt: integer('updated_at', { mode: 'timestamp' }).default(sql`(unixepoch())`),
})

// Helper functions for slug generation and data normalization
function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '') // Remove special characters
    .replace(/\s+/g, '-') // Replace spaces with hyphens
    .replace(/-+/g, '-') // Replace multiple hyphens with single hyphen
    .replace(/^-|-$/g, '') // Remove leading/trailing hyphens
}

function normalizeDate(dateString: string): string {
  const date = new Date(dateString)
  if (Number.isNaN(date.getTime())) {
    throw new Error('Invalid date format')
  }
  return date.toISOString().split('T')[0] // Return YYYY-MM-DD format
}

function normalizeTime(timeString: string): string {
  // Handle various time formats and convert to HH:MM (24-hour format)
  const timeRegex = /^(\d{1,2}):(\d{2})(\s*(AM|PM))?$/i
  const match = timeString.trim().match(timeRegex)

  if (!match) {
    throw new Error('Invalid time format. Use HH:MM or HH:MM AM/PM')
  }

  let hours = parseInt(match[1], 10)
  const minutes = match[2]
  const period = match[4]?.toUpperCase()

  if (period) {
    // Convert 12-hour to 24-hour format
    if (period === 'PM' && hours !== 12) hours += 12
    if (period === 'AM' && hours === 12) hours = 0
  }

  if (hours < 0 || hours > 23 || parseInt(minutes, 10) < 0 || parseInt(minutes, 10) > 59) {
    throw new Error('Invalid time values')
  }

  return `${hours.toString().padStart(2, '0')}:${minutes}`
}

// Base schemas with additional validations
export const eventInsertBase = createInsertSchema(events, {
  title: z
    .string()
    .min(1, 'Title is required')
    .max(100, 'Title cannot exceed 100 characters')
    .trim(),
  slug: z.string().toLowerCase().trim().optional(),
  description: z
    .string()
    .min(1, 'Description is required')
    .max(1000, 'Description cannot exceed 1000 characters')
    .trim(),
  overview: z
    .string()
    .min(1, 'Overview is required')
    .max(500, 'Overview cannot exceed 500 characters')
    .trim(),
  image: z.string().min(1, 'Image URL is required').trim(),
  venue: z.string().min(1, 'Venue is required').trim(),
  location: z.string().min(1, 'Location is required').trim(),
  date: z.string().min(1, 'Date is required'),
  time: z.string().min(1, 'Time is required'),
  mode: z.enum(['online', 'offline', 'hybrid'], {
    message: 'Mode must be either online, offline, or hybrid',
  }),
  audience: z.string().min(1, 'Audience is required').trim(),
  organizer: z.string().min(1, 'Organizer is required').trim(),
  agenda: z.array(z.string()).min(1, 'At least one agenda item is required'),
}).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
})

export const insertEventSchema = eventInsertBase
  .transform((data, ctx) => {
    const slug = data.slug ? generateSlug(data.slug) : generateSlug(data.title)
    let date = data.date
    let time = data.time

    try {
      date = normalizeDate(data.date)
    } catch (error) {
      ctx.addIssue({
        code: 'custom',
        message: (error as Error).message,
        path: ['date'],
      })
    }

    try {
      time = normalizeTime(data.time)
    } catch (error) {
      ctx.addIssue({
        code: 'custom',
        message: (error as Error).message,
        path: ['time'],
      })
    }

    return {
      ...data,
      slug,
      date,
      time,
    }
  })
  .refine((data) => !!data.slug && data.slug.length > 0 && data.slug === generateSlug(data.slug), {
    message: 'Slug must be a valid URL-friendly string',
    path: ['slug'],
  })

export const selectEventSchema = createSelectSchema(events, {
  id: z.number(),
  title: z.string(),
  slug: z.string(),
  description: z.string(),
  overview: z.string(),
  image: z.string(),
  venue: z.string(),
  location: z.string(),
  date: z.string(),
  time: z.string(),
  mode: z.enum(['online', 'offline', 'hybrid']),
  audience: z.string(),
  agenda: z.array(z.string()),
  organizer: z.string(),
  createdAt: z.date(),
  updatedAt: z.date(),
})

export const updateEventSchema = eventInsertBase.partial()

export type Event = typeof events.$inferSelect
export type NewEvent = typeof events.$inferInsert
export type InsertEventInput = z.infer<typeof insertEventSchema>
export type SelectEventOutput = z.infer<typeof selectEventSchema>
export type UpdateEventInput = z.infer<typeof updateEventSchema>

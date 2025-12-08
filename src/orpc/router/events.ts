import { and, eq, getTableColumns, inArray, ne } from 'drizzle-orm'
import * as z from 'zod'
import { db } from '@/db'
import { insertEventSchema } from '@/db/events'
import { events, eventTags } from '@/db/schema'
import { publicProcedure } from '../root'

export const getAllEvents = publicProcedure.handler(async () => {
  const result = await db.select().from(events)

  return result
})

export const getEventBySlug = publicProcedure
  .input(z.object({ slug: z.string() }))
  .handler(async ({ input }) => {
    const event = await db.query.events.findFirst({
      where: eq(events.slug, input.slug),
      with: {
        eventTags: {
          with: {
            tag: true,
          },
        },
      },
    })

    if (!event) {
      throw new Error('Event not found')
    }

    return {
      ...event,
      tags: event.eventTags.map((et) => et.tag.name),
    }
  })

export const getSimilarEventsBySlug = publicProcedure
  .input(z.object({ slug: z.string() }))
  .handler(async ({ input }) => {
    try {
      const targetEvent = await db.query.events.findFirst({
        where: eq(events.slug, input.slug),
        with: { eventTags: true },
      })

      if (!targetEvent || !targetEvent.eventTags.length) {
        return []
      }

      const tagIds = targetEvent.eventTags.map((et) => et.tagId)

      const similarEvents = await db
        .selectDistinct({ ...getTableColumns(events) })
        .from(events)
        .innerJoin(eventTags, eq(events.id, eventTags.eventId))
        .where(and(ne(events.id, targetEvent.id), inArray(eventTags.tagId, tagIds)))

      return similarEvents
    } catch (error) {
      console.error('Failed to fetch similar events:', error)
      return []
    }
  })


export const createEvent = publicProcedure
  .input(insertEventSchema)
  .handler(async ({ input }) => {
    const result = await db.insert(events).values(input).returning()
    return result[0]
  })

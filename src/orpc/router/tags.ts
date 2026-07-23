import { count, desc, eq, sql } from 'drizzle-orm'
import * as z from 'zod'
import { db } from '@/db'
import { eventTags, tags } from '@/db/schema'
import { publicProcedure } from '../root'

export const getAllTags = publicProcedure.handler(async () => {
  // Get all tags with event count
  const allTags = await db
    .select({
      name: tags.name,
      eventCount: sql<number>`count(${eventTags.eventId})`.mapWith(Number),
    })
    .from(tags)
    .leftJoin(eventTags, eq(tags.id, eventTags.tagId))
    .groupBy(tags.id)
    .orderBy(desc(sql`count(${eventTags.eventId})`))

  return allTags
})

export const getPopularTags = publicProcedure
  .input(z.object({ limit: z.number().optional().default(10) }))
  .handler(async ({ input }) => {
    const popularTags = await db
      .select({
        name: tags.name,
        eventCount: sql<number>`count(${eventTags.eventId})`.mapWith(Number),
      })
      .from(tags)
      .leftJoin(eventTags, eq(tags.id, eventTags.tagId))
      .groupBy(tags.id)
      .orderBy(desc(sql`count(${eventTags.eventId})`))
      .limit(input.limit)

    return popularTags
  })

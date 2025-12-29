import { and, count, eq, sql } from 'drizzle-orm'
import * as z from 'zod'
import { db } from '@/db'
import { bookings, eventViews } from '@/db/schema'
import { publicProcedure } from '../root'

export const getAnalytics = publicProcedure
  .input(
    z
      .object({
        days: z.number().min(1).max(365).default(30),
      })
      .optional(),
  )
  .handler(async ({ input }) => {
    const days = input?.days ?? 30
    const startDate = new Date()
    startDate.setDate(startDate.getDate() - days)

    // Get date range for comparison (previous period)
    const prevStartDate = new Date(startDate)
    prevStartDate.setDate(prevStartDate.getDate() - days)

    const startDateStr = startDate.toISOString().split('T')[0]
    const prevStartDateStr = prevStartDate.toISOString().split('T')[0]

    // Fetch time-series data for views and bookings by date
    const viewData = await db
      .select({
        date: eventViews.viewDate,
        views: eventViews.views,
      })
      .from(eventViews)
      .where(sql`${eventViews.viewDate} >= ${startDateStr}`)
      .orderBy(eventViews.viewDate)

    const bookingData = await db
      .select({
        date: sql<string>`DATE(${bookings.createdAt})`,
        count: count(),
      })
      .from(bookings)
      .where(sql`DATE(${bookings.createdAt}) >= ${startDateStr}`)
      .groupBy(sql`DATE(${bookings.createdAt})`)
      .orderBy(sql`DATE(${bookings.createdAt})`)

    // Create a map for all dates in the range
    const timeSeriesMap = new Map<string, { views: number; bookings: number; ctr: number }>()

    for (let i = days - 1; i >= 0; i--) {
      const date = new Date()
      date.setDate(date.getDate() - i)
      const dateStr = date.toISOString().split('T')[0]
      timeSeriesMap.set(dateStr, { views: 0, bookings: 0, ctr: 0 })
    }

    // Aggregate views by date
    viewData.forEach((row) => {
      const existing = timeSeriesMap.get(row.date)
      if (existing) {
        existing.views = row.views
      }
    })

    // Aggregate bookings by date
    bookingData.forEach((row) => {
      const existing = timeSeriesMap.get(row.date)
      if (existing) {
        existing.bookings = row.count
      }
    })

    // Calculate CTR for each date
    timeSeriesMap.forEach((data) => {
      data.ctr = data.views > 0 ? (data.bookings / data.views) * 100 : 0
    })

    // Convert to array
    const timeSeries = Array.from(timeSeriesMap.entries()).map(([date, data]) => ({
      date,
      ...data,
    }))

    // Calculate current period totals
    const currentViews = timeSeries.reduce((sum, d) => sum + d.views, 0)
    const currentBookings = timeSeries.reduce((sum, d) => sum + d.bookings, 0)

    // Calculate previous period totals for comparison
    const prevViewData = await db
      .select({
        total: sql<number>`SUM(${eventViews.views})`.mapWith(Number),
      })
      .from(eventViews)
      .where(sql`${eventViews.viewDate} >= ${prevStartDateStr} AND ${eventViews.viewDate} < ${startDateStr}`)

    const prevBookingData = await db
      .select({
        count: count(),
      })
      .from(bookings)
      .where(
        sql`DATE(${bookings.createdAt}) >= ${prevStartDateStr} AND DATE(${bookings.createdAt}) < ${startDateStr}`,
      )

    const prevViews = prevViewData[0]?.total || 0
    const prevBookings = prevBookingData[0]?.count || 0

    // Calculate percentage changes
    const viewsChange = prevViews > 0 ? ((currentViews - prevViews) / prevViews) * 100 : 0
    const bookingsChange =
      prevBookings > 0 ? ((currentBookings - prevBookings) / prevBookings) * 100 : 0

    const currentCtr = currentViews > 0 ? (currentBookings / currentViews) * 100 : 0
    const prevCtr = prevViews > 0 ? (prevBookings / prevViews) * 100 : 0
    const ctrChange = prevCtr > 0 ? ((currentCtr - prevCtr) / prevCtr) * 100 : 0

    return {
      summary: {
        totalViews: currentViews,
        totalBookings: currentBookings,
        avgCtr: Number(currentCtr.toFixed(2)),
        viewsChange: Number(viewsChange.toFixed(1)),
        bookingsChange: Number(bookingsChange.toFixed(1)),
        ctrChange: Number(ctrChange.toFixed(1)),
      },
      timeSeries,
      lastUpdated: new Date().toISOString(),
    }
  })

export const recordEventView = publicProcedure
  .input(
    z.object({
      eventId: z.number(),
    }),
  )
  .handler(async ({ input }) => {
    const today = new Date().toISOString().split('T')[0]

    // Check if a record already exists for this event and date
    const existing = await db.query.eventViews.findFirst({
      where: and(eq(eventViews.eventId, input.eventId), eq(eventViews.viewDate, today)),
    })

    if (existing) {
      // Increment the view count
      const [updated] = await db
        .update(eventViews)
        .set({ views: existing.views + 1 })
        .where(eq(eventViews.id, existing.id))
        .returning()
      return updated
    }

    // Create a new view record
    const [newView] = await db
      .insert(eventViews)
      .values({
        eventId: input.eventId,
        viewDate: today,
        views: 1,
      })
      .returning()

    return newView
  })

import fs from 'node:fs/promises'
import path from 'node:path'

import { test as teardown } from '@playwright/test'
import Database from 'better-sqlite3'
import { drizzle } from 'drizzle-orm/better-sqlite3'
import { eq, like } from 'drizzle-orm'

import * as schema from '@/db/schema'

// Test event prefix to identify test data
const TEST_EVENT_PREFIX = 'e2e-test-'

teardown('cleanup test data', async () => {
  const dbPath = path.join(process.cwd(), 'dev-events.db')

  try {
    // Check if database file exists
    await fs.access(dbPath)

    // Initialize database connection
    const sqlite = new Database(dbPath)
    const db = drizzle(sqlite, { schema })

    console.log('Cleaning up test data...')

    // Delete test events (those starting with e2e-test- in title or slug)
    const testEvents = await db
      .select()
      .from(schema.events)
      .where(like(schema.events.title, `${TEST_EVENT_PREFIX}%`))

    for (const event of testEvents) {
      console.log(`Deleting test event: ${event.title} (id: ${event.id})`)

      // Delete related event tags
      await db.delete(schema.eventTags).where(eq(schema.eventTags.eventId, event.id))

      // Delete related bookings
      await db.delete(schema.bookings).where(eq(schema.bookings.eventId, event.id))

      // Delete the event itself
      await db.delete(schema.events).where(eq(schema.events.id, event.id))
    }

    console.log(`Cleaned up ${testEvents.length} test events`)

    // Close database connection
    sqlite.close()
  } catch (error) {
    // Database file might not exist yet, which is fine for first run
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') {
      console.log('Database file does not exist yet, skipping cleanup')
    } else {
      console.error('Error during cleanup:', error)
    }
  }
})

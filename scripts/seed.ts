// Set environment variable directly
process.env.DATABASE_URL = './dev-events.db'

import { db } from '../src/db'
import { events } from '../src/db/schema'
import { tags, eventTags } from '../src/db/schema'
import { events as mockEvents } from '../src/lib/constants'

async function seed() {
  console.log('🌱 Starting database seeding...')

  // Clear existing data
  await db.delete(eventTags)
  await db.delete(events)
  await db.delete(tags)
  console.log('🧹 Cleared existing data')

  // Create tags
  const allTags = [
    'react', 'javascript', 'frontend', 'web', 'conference', 'summit',
    'kubernetes', 'cloud-native', 'k8s', 'devops', 'infrastructure',
    'aws', 'cloud', 'amazon', 'serverless', 're:invent',
    'next.js', 'vercel', 'jamstack', 'fullstack', 'react-ecosystem',
    'google-cloud', 'gcp', 'ai', 'ml', 'infrastructure-as-code',
    'ethereum', 'blockchain', 'web3', 'solidity', 'smart-contracts',
    'hackathon', 'open-source', 'linux', 'oss', 'community'
  ]

  const createdTags = await Promise.all(
    allTags.map(async (tagName) => {
      const [tag] = await db.insert(tags).values({
        name: tagName.toLowerCase().trim(),
      }).returning()
      return tag
    })
  )

  const tagMap = createdTags.reduce((map, tag) => {
    map[tag.name] = tag.id
    return map
  }, {} as Record<string, number>)

  console.log(`🏷️  Created ${createdTags.length} tags`)

  // Function to get tag IDs for an event
  function getTagsForEvent(title: string, description?: string): number[] {
    const tagIds: number[] = []
    const lowerTitle = title.toLowerCase()
    const lowerDesc = description?.toLowerCase() || ''

    // React/Next.js events
    if (lowerTitle.includes('react') || lowerDesc.includes('react')) {
      tagIds.push(tagMap['react'], tagMap['javascript'], tagMap['frontend'], tagMap['web'])
    }
    if (lowerTitle.includes('next.js')) {
      tagIds.push(tagMap['next.js'], tagMap['vercel'], tagMap['jamstack'], tagMap['fullstack'], tagMap['react-ecosystem'])
    }

    // Cloud/Kubernetes events
    if (lowerTitle.includes('kubecon') || lowerTitle.includes('cloudnative')) {
      tagIds.push(tagMap['kubernetes'], tagMap['cloud-native'], tagMap['k8s'], tagMap['devops'], tagMap['infrastructure'])
    }

    // AWS events
    if (lowerTitle.includes('aws') || lowerTitle.includes('reinvent')) {
      tagIds.push(tagMap['aws'], tagMap['cloud'], tagMap['amazon'], tagMap['serverless'])
    }

    // Google Cloud events
    if (lowerTitle.includes('google cloud')) {
      tagIds.push(tagMap['google-cloud'], tagMap['gcp'], tagMap['cloud'], tagMap['ai'], tagMap['ml'], tagMap['infrastructure-as-code'])
    }

    // Blockchain/Web3 events
    if (lowerTitle.includes('ethglobal') || lowerTitle.includes('ethereum')) {
      tagIds.push(tagMap['ethereum'], tagMap['blockchain'], tagMap['web3'], tagMap['solidity'], tagMap['smart-contracts'])
    }

    // General tags
    if (lowerTitle.includes('hackathon')) {
      tagIds.push(tagMap['hackathon'])
    }
    if (lowerTitle.includes('open source') || lowerTitle.includes('oss')) {
      tagIds.push(tagMap['open-source'], tagMap['oss'], tagMap['community'])
    }

    // Add generic tags for all events
    tagIds.push(tagMap['conference'], tagMap['web'], tagMap['community'])

    return [...new Set(tagIds)] // Remove duplicates
  }

  // Insert events
  const createdEvents = await Promise.all(
    mockEvents.map(async (event) => {
      const [createdEvent] = await db.insert(events).values({
        title: event.title,
        slug: event.slug,
        description: `Join us for ${event.title}, an exciting technology conference featuring the latest trends and innovations in the industry.`,
        overview: `${event.title} is a premier technology event bringing together developers, engineers, and industry leaders from around the world.`,
        image: event.image,
        venue: 'TBD',
        location: event.location,
        date: event.date,
        time: event.time,
        mode: event.location.toLowerCase().includes('hybrid') ? 'hybrid' : 'offline',
        audience: 'Developers, Engineers, Students, Tech Enthusiasts',
        agenda: [
          'Opening Keynote',
          'Technical Sessions',
          'Workshops',
          'Networking Break',
          'Panel Discussions',
          'Closing Ceremony'
        ],
        organizer: 'Tech Events Organization',
      }).returning()

      // Add tags to event
      const tagIds = getTagsForEvent(event.title, event.slug)
      await Promise.all(
        tagIds.map(tagId =>
          db.insert(eventTags).values({
            eventId: createdEvent.id,
            tagId,
          })
        )
      )

      return createdEvent
    })
  )

  console.log(`📅 Created ${createdEvents.length} events with tags`)

  // Display summary
  console.log('\n✨ Database seeding complete!')
  console.log('\n📊 Summary:')
  console.log(`   Events: ${createdEvents.length}`)
  console.log(`   Tags: ${createdTags.length}`)

  console.log('\n🎯 Events created:')
  createdEvents.forEach(event => {
    console.log(`   • ${event.title} (${event.slug})`)
  })

  process.exit(0)
}

seed().catch((error) => {
  console.error('❌ Error seeding database:', error)
  process.exit(1)
})
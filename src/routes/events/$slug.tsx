import { createFileRoute, notFound } from '@tanstack/react-router'
import EventDetails from '@/components/EventDetails'
import { orpc } from '@/orpc/client'

export const Route = createFileRoute('/events/$slug')({
  loader: async ({ params, context }) => {
    const slug = params.slug

    try {
      // Check if event exists before prefetching
      await context.queryClient.prefetchQuery(
        orpc.events.getEventBySlug.queryOptions({
          input: { slug },
        }),
      )

      // Prefetch similar events
      await context.queryClient.prefetchQuery(
        orpc.events.getSimilarEventsBySlug.queryOptions({
          input: { slug },
        }),
      )

      return { slug }
    } catch (error) {
      // If it's a notFound error, throw it to trigger 404
      if (error instanceof Error && error.message === 'Event not found') {
        throw notFound()
      }
      // Re-throw other errors
      throw error
    }
  },
  component: RouteComponent,
})

function RouteComponent() {
  const { slug } = Route.useLoaderData()
  return <EventDetails slug={slug} />
}

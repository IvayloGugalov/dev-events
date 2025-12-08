import { createFileRoute, notFound } from '@tanstack/react-router'
import EventDetails from '@/components/EventDetails'
import DefaultNotFoundComponent from '@/components/NotFound'
import { orpc } from '@/orpc/client'

export const Route = createFileRoute('/events/$slug')({
  loader: async ({ params, context }) => {
    const slug = params.slug

    const event = await context.queryClient.ensureQueryData(
      orpc.events.getEventBySlug.queryOptions({
        input: { slug },
      }),
    )

    if (!event) throw notFound()

    await context.queryClient.prefetchQuery(
      orpc.events.getSimilarEventsBySlug.queryOptions({
        input: { slug },
      }),
    )

    return { slug }
  },
  component: RouteComponent,
  notFoundComponent: () => <DefaultNotFoundComponent />,
})

function RouteComponent() {
  const { slug } = Route.useLoaderData()
  return <EventDetails slug={slug} />
}

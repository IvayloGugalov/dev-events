import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { orpc } from '@/orpc/client'

export const useCreateEvent = () => {
  const queryClient = useQueryClient()

  return useMutation(
    orpc.events.createEvent.mutationOptions({
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: orpc.events.getAllEvents.key() })
      },
    }),
  )
}

export const useEventBySlug = (slug: string) => {
  return useQuery(
    orpc.events.getEventBySlug.queryOptions({
      input: { slug },
    }),
  )
}

export const useSimilarEventsBySlug = (slug: string) => {
  return useQuery(
    orpc.events.getSimilarEventsBySlug.queryOptions({
      input: { slug },
    }),
  )
}

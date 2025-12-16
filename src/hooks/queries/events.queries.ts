import { useMutation, useQueryClient } from '@tanstack/react-query'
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

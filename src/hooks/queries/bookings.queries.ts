import { useMutation } from '@tanstack/react-query'
import { orpc } from '@/orpc/client'

export const useCreateBooking = (eventId: number, slug: string) => {
  return useMutation(
    orpc.bookings.createBooking.mutationOptions({
      onError: (_error, _variables, context) => {
        console.error('Booking creation failed:', _error)
      },
      onSuccess: (data, variables) => {
        console.log('Booking created successfully:', data)
      },
    }),
  )
}

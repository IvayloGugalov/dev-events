import { useMutation } from '@tanstack/react-query'
import { Activity, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { orpc } from '@/orpc/client'

const useCreateBooking = (eventId: number, slug: string) => {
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

const BookEvent = ({ eventId, slug }: { eventId: number; slug: string }) => {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const createBooking = useCreateBooking(eventId, slug)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)

    if (!email.trim()) {
      setError('Please enter a valid email address')
      return
    }

    try {
      await createBooking.mutateAsync({
        eventId,
        email: email.trim().toLowerCase(),
      })

      setSubmitted(true)
      setEmail('')
    } catch (err) {
      // Error is already handled in the mutation hook
      console.error('Submit error:', err)
    }
  }

  return (
    <div className='flex flex-col gap-6'>
      <Activity mode={submitted ? 'visible' : 'hidden'}>
        <div className='text-center p-4 bg-green-50 rounded-lg border border-green-200'>
          <p className='text-sm text-green-800 font-medium'>✓ Thank you for signing up!</p>
          <p className='text-xs text-green-600 mt-1'>Check your email for confirmation details.</p>
        </div>
      </Activity>
      <Activity mode={!submitted ? 'visible' : 'hidden'}>
        <form className='flex flex-col gap-6' onSubmit={handleSubmit}>
          <div className='flex flex-col gap-2'>
            <label
              htmlFor='email'
              className='text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70'
            >
              Email Address
            </label>
            <Input
              type='email'
              value={email}
              onChange={(e) => {
                setEmail(e.target.value)
                setError(null) // Clear error when user starts typing
              }}
              placeholder='Enter your email address'
              disabled={createBooking.isPending}
              className={`bg-dark-200 rounded-[6px] px-5 py-2.5 ${error ? 'border-red-300 focus-visible:ring-red-500' : ''}`}
            />
            {error && <p className='mt-1 text-sm text-red-600'>{error}</p>}
            {createBooking.error && (
              <p className='mt-1 text-sm text-red-600'>
                {createBooking.error.message || 'Failed to create booking. Please try again.'}
              </p>
            )}
          </div>

          <Button
            className='bg-primary hover:bg-primary/90 w-full cursor-pointer items-center justify-center rounded-[6px] px-4 py-2.5 text-lg font-semibold text-black'
            type='submit'
            disabled={createBooking.isPending}
          >
            {createBooking.isPending ? (
              <div className='flex items-center justify-center gap-2'>
                <div className='animate-spin rounded-full h-4 w-4 border-b-2 border-black'></div>
                Booking...
              </div>
            ) : (
              'Book Your Spot'
            )}
          </Button>
        </form>
      </Activity>
    </div>
  )
}

export default BookEvent

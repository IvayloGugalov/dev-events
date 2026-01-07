import { useForm } from '@tanstack/react-form'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { Link, useNavigate } from '@tanstack/react-router'
import { format } from 'date-fns'
import { ChevronDownIcon } from 'lucide-react'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Calendar } from '@/components/ui/calendar'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { insertEventSchema } from '@/db/events'
import { useCreateEvent } from '@/hooks/queries/events.queries'

const CreateEvent = () => {
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)

  const createEventMutation = useCreateEvent()

  const form = useForm({
    defaultValues: {
      title: '',
      description: '',
      overview: '',
      image: '',
      venue: '',
      location: '',
      date: '',
      time: '10:00:00',
      mode: 'offline' as 'offline' | 'online' | 'hybrid',
      audience: '',
      organizer: '',
      agenda: [''],
    },
    validators: {
      onSubmit: insertEventSchema,
    },
    onSubmit: async ({ value }) => {
      const filteredAgenda = value.agenda.filter((item) => item.trim() !== '')
      const eventData = {
        ...value,
        agenda: filteredAgenda.length > 0 ? filteredAgenda : [''],
      }

      const result = insertEventSchema.safeParse(eventData)
      if (result.success) {
        createEventMutation.mutate(result.data)
      }
    },
  })

  return (
    <div className='min-h-screen container mx-auto px-4 py-8'>
      <div className='max-w-2xl mx-auto'>
        <h1 className='text-3xl font-bold mb-8'>Create New Event</h1>

        <form
          onSubmit={(e) => {
            e.preventDefault()
            e.stopPropagation()
            form.handleSubmit()
          }}
          className='space-y-6'
        >
          <form.Field name='title'>
            {(field) => (
              <div>
                <Label htmlFor={field.name}>Title</Label>
                <Input
                  id={field.name}
                  value={field.state.value}
                  onChange={(e) => field.handleChange(e.target.value)}
                  placeholder='Event title'
                  className='mt-2'
                  onBlur={field.handleBlur}
                />
                {field.state.meta.isValidating && (
                  <p className='text-sm text-muted-foreground mt-1'>Checking availability...</p>
                )}
                {field.state.meta.errors && (
                  <p className='text-sm text-destructive mt-1'>
                    {field.state.meta.errors[0]?.message}
                  </p>
                )}
              </div>
            )}
          </form.Field>

          <form.Field name='description'>
            {(field) => (
              <div>
                <Label htmlFor={field.name}>Description</Label>
                <Textarea
                  id={field.name}
                  value={field.state.value}
                  onChange={(e) => field.handleChange(e.target.value)}
                  placeholder='Detailed description of the event'
                  rows={4}
                  className='mt-2'
                  onBlur={field.handleBlur}
                />
                <div className='flex justify-between text-sm text-muted-foreground mt-1'>
                  <span>Provide a detailed description of your event</span>
                  <span>{(field.state.value || '').length}/1000</span>
                </div>
                {field.state.meta.errors && (
                  <p className='text-sm text-destructive mt-1'>
                    {field.state.meta.errors[0]?.message}
                  </p>
                )}
              </div>
            )}
          </form.Field>

          <form.Field name='overview'>
            {(field) => (
              <div>
                <Label htmlFor={field.name}>Overview</Label>
                <Textarea
                  id={field.name}
                  value={field.state.value}
                  onChange={(e) => field.handleChange(e.target.value)}
                  placeholder='Brief overview (max 500 characters)'
                  rows={2}
                  className='mt-2'
                  onBlur={field.handleBlur}
                />
                <div className='flex justify-between text-sm text-muted-foreground mt-1'>
                  <span>Brief overview for quick preview</span>
                  <span>{(field.state.value || '').length}/500</span>
                </div>
                {field.state.meta.errors && (
                  <p className='text-sm text-destructive mt-1'>
                    {field.state.meta.errors[0]?.message}
                  </p>
                )}
              </div>
            )}
          </form.Field>

          <form.Field name='image'>
            {(field) => (
              <div>
                <Label htmlFor={field.name}>Image URL</Label>
                <Input
                  id={field.name}
                  value={field.state.value}
                  onChange={(e) => field.handleChange(e.target.value)}
                  placeholder='https://example.com/event-image.jpg'
                  className='mt-2'
                  onBlur={field.handleBlur}
                />
                {field.state.meta.errors && (
                  <p className='text-sm text-destructive mt-1'>
                    {field.state.meta.errors[0]?.message}
                  </p>
                )}
              </div>
            )}
          </form.Field>

          <form.Field name='venue'>
            {(field) => (
              <div>
                <Label htmlFor={field.name}>Venue</Label>
                <Input
                  id={field.name}
                  value={field.state.value}
                  onChange={(e) => field.handleChange(e.target.value)}
                  placeholder='Event venue'
                  className='mt-2'
                  onBlur={field.handleBlur}
                />
                {field.state.meta.errors && (
                  <p className='text-sm text-destructive mt-1'>
                    {field.state.meta.errors[0]?.message}
                  </p>
                )}
              </div>
            )}
          </form.Field>

          <form.Field name='location'>
            {(field) => (
              <div>
                <Label htmlFor={field.name}>Location</Label>
                <Input
                  id={field.name}
                  value={field.state.value}
                  onChange={(e) => field.handleChange(e.target.value)}
                  placeholder='City, Country'
                  className='mt-2'
                  onBlur={field.handleBlur}
                />
                {field.state.meta.errors && (
                  <p className='text-sm text-destructive mt-1'>
                    {field.state.meta.errors[0]?.message}
                  </p>
                )}
              </div>
            )}
          </form.Field>

          <div className='flex gap-6'>
            <form.Field name='date'>
              {(field) => {
                const dateValue = field.state.value ? new Date(field.state.value) : undefined
                const isValidDate = dateValue && !isNaN(dateValue.getTime())

                return (
                  <div className='flex w-full flex-col gap-3'>
                    <Label htmlFor={field.name} className='px-1'>
                      Date
                    </Label>
                    <div>
                      <Popover open={open} onOpenChange={setOpen}>
                        <PopoverTrigger asChild>
                          <Button
                            variant='outline'
                            id={field.name}
                            className='w-full justify-between font-normal'
                          >
                            {isValidDate ? format(dateValue, 'PPP') : 'Pick a date'}
                            <ChevronDownIcon />
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className='w-auto overflow-hidden p-0' align='start'>
                          <Calendar
                            mode='single'
                            captionLayout='dropdown'
                            selected={isValidDate ? dateValue : undefined}
                            onSelect={(date) => {
                              field.handleChange(date ? format(date, 'PPP') : '')
                              setOpen(false)
                            }}
                          />
                        </PopoverContent>
                      </Popover>
                      {field.state.meta.errors && (
                        <p className='text-sm text-destructive mt-1'>
                          {field.state.meta.errors[0]?.message}
                        </p>
                      )}
                    </div>
                  </div>
                )
              }}
            </form.Field>

            <div className='flex gap-4'>
              <form.Field name='time'>
                {(field) => (
                  <div className='flex flex-col gap-3'>
                    <Label htmlFor={field.name} className='px-1'>
                      Time
                    </Label>
                    <div>
                      <Input
                        id={field.name}
                        type='time'
                        step={'1'}
                        value={field.state.value}
                        onChange={(e) => field.handleChange(e.target.value)}
                        className='bg-background appearance-none [&::-webkit-calendar-picker-indicator]:hidden [&::-webkit-calendar-picker-indicator]:appearance-none'
                        onBlur={field.handleBlur}
                      />
                      {field.state.meta.errors && (
                        <p className='text-sm text-destructive mt-1'>
                          {field.state.meta.errors[0]?.message}
                        </p>
                      )}
                    </div>
                  </div>
                )}
              </form.Field>
            </div>
          </div>

          <form.Field name='mode'>
            {(field) => (
              <div>
                <Label htmlFor={field.name}>Mode</Label>
                <Select
                  value={field.state.value}
                  onValueChange={(value) =>
                    field.handleChange(value as 'online' | 'offline' | 'hybrid')
                  }
                >
                  <SelectTrigger className='mt-2'>
                    <SelectValue placeholder='Select mode' />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value='offline'>Offline</SelectItem>
                    <SelectItem value='online'>Online</SelectItem>
                    <SelectItem value='hybrid'>Hybrid</SelectItem>
                  </SelectContent>
                </Select>
                {field.state.meta.errors && (
                  <p className='text-sm text-destructive mt-1'>
                    {field.state.meta.errors[0]?.message}
                  </p>
                )}
              </div>
            )}
          </form.Field>

          <form.Field name='audience'>
            {(field) => (
              <div>
                <Label htmlFor={field.name}>Audience</Label>
                <Input
                  id={field.name}
                  value={field.state.value}
                  onChange={(e) => field.handleChange(e.target.value)}
                  placeholder='Developers, Designers, etc.'
                  className='mt-2'
                  onBlur={field.handleBlur}
                />
                {field.state.meta.errors && (
                  <p className='text-sm text-destructive mt-1'>
                    {field.state.meta.errors[0]?.message}
                  </p>
                )}
              </div>
            )}
          </form.Field>

          <form.Field name='organizer'>
            {(field) => (
              <div>
                <Label htmlFor={field.name}>Organizer</Label>
                <Input
                  id={field.name}
                  value={field.state.value}
                  onChange={(e) => field.handleChange(e.target.value)}
                  placeholder='Organization name'
                  className='mt-2'
                  onBlur={field.handleBlur}
                />
                {field.state.meta.errors && (
                  <p className='text-sm text-destructive mt-1'>
                    {field.state.meta.errors[0]?.message}
                  </p>
                )}
              </div>
            )}
          </form.Field>

          <form.Field name='agenda'>
            {(field) => (
              <div>
                <Label htmlFor={field.name}>
                  Agenda <span className='text-muted-foreground'>(optional)</span>
                </Label>
                <div className='space-y-2 mt-2'>
                  {field.state.value.map((item, index) => (
                    <div key={`${index}-${item}`} className='flex gap-2'>
                      <Input
                        value={item}
                        onChange={(e) => {
                          const newAgenda = [...field.state.value]
                          newAgenda[index] = e.target.value
                          field.handleChange(newAgenda)
                        }}
                        placeholder={`Agenda item ${index + 1}`}
                        onBlur={field.handleBlur}
                        className={item.length > 200 ? 'border-destructive' : ''}
                      />
                      {field.state.value.length > 1 && (
                        <Button
                          type='button'
                          variant='destructive'
                          onClick={() => {
                            const newAgenda = field.state.value.filter((_, i) => i !== index)
                            field.handleChange(newAgenda)
                          }}
                          className='px-3'
                        >
                          Remove
                        </Button>
                      )}
                    </div>
                  ))}
                  <div className='flex flex-col gap-2'>
                    <Button
                      type='button'
                      variant='outline'
                      onClick={() => {
                        if (field.state.value.length < 20) {
                          field.handleChange([...field.state.value, ''])
                        }
                      }}
                      className='mt-2'
                      disabled={field.state.value.length >= 20}
                    >
                      Add Agenda Item
                    </Button>
                    <p className='text-sm text-muted-foreground'>
                      {field.state.value.length}/20 items
                    </p>
                  </div>
                </div>
                {field.state.meta.errors && (
                  <p className='text-sm text-destructive mt-1'>
                    {field.state.meta.errors[0]?.message}
                  </p>
                )}
              </div>
            )}
          </form.Field>

          <div className='flex gap-4'>
            <form.Subscribe selector={(state) => [state.canSubmit, state.isSubmitting]}>
              {([canSubmit, isSubmitting]) => (
                <Button
                  type='submit'
                  disabled={!canSubmit || createEventMutation.isPending}
                  className='flex-1'
                >
                  {isSubmitting || createEventMutation.isPending ? (
                    <>
                      <div className='animate-spin rounded-full h-4 w-4 border-b-2 border-current mr-2' />
                      Creating Event...
                    </>
                  ) : (
                    'Create Event'
                  )}
                </Button>
              )}
            </form.Subscribe>
            <Button asChild variant='outline'>
              <Link to='/'>Cancel</Link>
            </Button>
          </div>

          {createEventMutation.error && (
            <div className='mt-4 p-4 rounded-md bg-destructive/10 border border-destructive/20'>
              <p className='text-sm text-destructive'>
                Error creating event:{' '}
                {createEventMutation.error.message || 'Something went wrong. Please try again.'}
              </p>
            </div>
          )}
        </form>
      </div>
    </div>
  )
}

export default CreateEvent

import { useState } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from '@tanstack/react-router'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { orpc } from '@/orpc/client'

const CreateEvent = () => {
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    overview: '',
    image: '',
    venue: '',
    location: '',
    date: '',
    time: '',
    mode: 'offline' as 'online' | 'offline' | 'hybrid',
    audience: '',
    organizer: '',
    agenda: [''],
  })

  const createEventMutation = useMutation({
    mutationFn: orpc.events.createEvent.mutate,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['events'] })
      navigate({ to: '/' })
    },
    onError: (error) => {
      console.error('Failed to create event:', error)
    },
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const filteredAgenda = formData.agenda.filter(item => item.trim() !== '')
    createEventMutation.mutate({
      ...formData,
      agenda: filteredAgenda,
    })
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleAgendaChange = (index: number, value: string) => {
    const newAgenda = [...formData.agenda]
    newAgenda[index] = value
    setFormData(prev => ({ ...prev, agenda: newAgenda }))
  }

  const addAgendaItem = () => {
    setFormData(prev => ({ ...prev, agenda: [...prev.agenda, ''] }))
  }

  const removeAgendaItem = (index: number) => {
    if (formData.agenda.length > 1) {
      const newAgenda = formData.agenda.filter((_, i) => i !== index)
      setFormData(prev => ({ ...prev, agenda: newAgenda }))
    }
  }

  return (
    <div className='min-h-screen container mx-auto px-4 py-8'>
      <div className='max-w-2xl mx-auto'>
        <h1 className='text-3xl font-bold mb-8'>Create New Event</h1>

        <form onSubmit={handleSubmit} className='space-y-6'>
          <div>
            <label className='block text-sm font-medium mb-2'>Title</label>
            <Input
              name='title'
              value={formData.title}
              onChange={handleInputChange}
              required
              placeholder='Event title'
            />
          </div>

          <div>
            <label className='block text-sm font-medium mb-2'>Description</label>
            <textarea
              name='description'
              value={formData.description}
              onChange={handleInputChange}
              required
              rows={4}
              className='w-full min-w-0 rounded-md border bg-transparent px-3 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground'
              placeholder='Detailed description of the event'
            />
          </div>

          <div>
            <label className='block text-sm font-medium mb-2'>Overview</label>
            <textarea
              name='overview'
              value={formData.overview}
              onChange={handleInputChange}
              required
              rows={2}
              className='w-full min-w-0 rounded-md border bg-transparent px-3 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground'
              placeholder='Brief overview (max 500 characters)'
            />
          </div>

          <div>
            <label className='block text-sm font-medium mb-2'>Image URL</label>
            <Input
              name='image'
              value={formData.image}
              onChange={handleInputChange}
              required
              placeholder='https://example.com/event-image.jpg'
            />
          </div>

          <div>
            <label className='block text-sm font-medium mb-2'>Venue</label>
            <Input
              name='venue'
              value={formData.venue}
              onChange={handleInputChange}
              required
              placeholder='Event venue'
            />
          </div>

          <div>
            <label className='block text-sm font-medium mb-2'>Location</label>
            <Input
              name='location'
              value={formData.location}
              onChange={handleInputChange}
              required
              placeholder='City, Country'
            />
          </div>

          <div className='grid grid-cols-2 gap-4'>
            <div>
              <label className='block text-sm font-medium mb-2'>Date</label>
              <Input
                name='date'
                type='date'
                value={formData.date}
                onChange={handleInputChange}
                required
              />
            </div>

            <div>
              <label className='block text-sm font-medium mb-2'>Time</label>
              <Input
                name='time'
                value={formData.time}
                onChange={handleInputChange}
                required
                placeholder='14:00'
              />
            </div>
          </div>

          <div>
            <label className='block text-sm font-medium mb-2'>Mode</label>
            <select
              name='mode'
              value={formData.mode}
              onChange={handleInputChange}
              required
              className='w-full min-w-0 rounded-md border bg-background px-3 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] h-9'
            >
              <option value='offline'>Offline</option>
              <option value='online'>Online</option>
              <option value='hybrid'>Hybrid</option>
            </select>
          </div>

          <div>
            <label className='block text-sm font-medium mb-2'>Audience</label>
            <Input
              name='audience'
              value={formData.audience}
              onChange={handleInputChange}
              required
              placeholder='Developers, Designers, etc.'
            />
          </div>

          <div>
            <label className='block text-sm font-medium mb-2'>Organizer</label>
            <Input
              name='organizer'
              value={formData.organizer}
              onChange={handleInputChange}
              required
              placeholder='Organization name'
            />
          </div>

          <div>
            <label className='block text-sm font-medium mb-2'>Agenda</label>
            {formData.agenda.map((item, index) => (
              <div key={index} className='flex gap-2 mb-2'>
                <Input
                  value={item}
                  onChange={(e) => handleAgendaChange(index, e.target.value)}
                  placeholder={`Agenda item ${index + 1}`}
                />
                {formData.agenda.length > 1 && (
                  <Button
                    type='button'
                    variant='destructive'
                    onClick={() => removeAgendaItem(index)}
                    className='px-3'
                  >
                    Remove
                  </Button>
                )}
              </div>
            ))}
            <Button
              type='button'
              variant='outline'
              onClick={addAgendaItem}
              className='mt-2'
            >
              Add Agenda Item
            </Button>
          </div>

          <div className='flex gap-4'>
            <Button
              type='submit'
              disabled={createEventMutation.isPending}
              className='flex-1'
            >
              {createEventMutation.isPending ? 'Creating...' : 'Create Event'}
            </Button>
            <Button
              type='button'
              variant='outline'
              onClick={() => navigate({ to: '/' })}
            >
              Cancel
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default CreateEvent
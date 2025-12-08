import { Link } from '@tanstack/react-router'
import { Calendar, Users } from 'lucide-react'
import FeatureGrid, { defaultFeatures } from './FeatureGrid'
import { Button } from './ui/button'

const DefaultNotFoundComponent = () => {
  return (
    <div className='flex flex-col items-center justify-center min-h-screen p-4'>
      <div className='max-w-4xl w-full text-center space-y-8'>
        <h1 className='text-4xl md:text-6xl font-bold text-foreground text-balance'>
          The page you are looking for is not found
        </h1>

        <div className='space-y-4'>
          <div className='py-20' />
          <p className='text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-pretty'>
            Join the premier platform for developer events. Discover meetups, conferences, and
            workshops in your area.
          </p>
        </div>

        <div className='flex flex-col sm:flex-row gap-4 justify-center'>
          <Button asChild size='lg'>
            <Link to='/events'>
              <Calendar className='w-4 h-4 mr-2' />
              Browse Events
            </Link>
          </Button>

          <Button asChild variant='outline' size='lg'>
            <Link to='/about'>
              <Users className='w-4 h-4 mr-2' />
              Learn More
            </Link>
          </Button>
        </div>

        <FeatureGrid features={defaultFeatures} className='mt-16' />
      </div>
    </div>
  )
}

export default DefaultNotFoundComponent

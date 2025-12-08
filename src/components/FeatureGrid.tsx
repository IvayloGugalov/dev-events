import { Calendar, Sparkles, Users } from 'lucide-react'

export interface Feature {
  icon: React.ReactNode
  title: string
  description: string
}

interface FeatureGridProps {
  features: Feature[]
  className?: string
}

const FeatureGrid = ({ features, className = '' }: FeatureGridProps) => {
  return (
    <div className={`grid grid-cols-1 md:grid-cols-3 gap-6 ${className}`}>
      {features.map((feature) => (
        <div
          key={feature.title}
          className='p-6 border border-border rounded-xl shadow-sm grid grid-rows-[auto_1fr_1fr] content-start'
        >
          <div className='grid grid-rows-subgrid gap-2 row-span-3'>
            <div className='flex justify-center'>{feature.icon}</div>
            <h3 className='text-lg font-semibold text-center'>{feature.title}</h3>
            <p className='text-muted-foreground text-sm text-center'>{feature.description}</p>
          </div>
        </div>
      ))}
    </div>
  )
}

// Default features for DevEvents
export const defaultFeatures: Feature[] = [
  {
    icon: <Calendar className='w-8 h-8 text-primary mb-4' />,
    title: 'Discover Events',
    description: 'Find the perfect developer events near you',
  },
  {
    icon: <Users className='w-8 h-8 text-primary mb-4' />,
    title: 'Connect',
    description: 'Network with fellow developers and mentors',
  },
  {
    icon: <Sparkles className='w-8 h-8 text-primary mb-4' />,
    title: 'Grow Skills',
    description: 'Learn from workshops and expert sessions',
  },
]

export default FeatureGrid

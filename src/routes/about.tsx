import { createFileRoute } from '@tanstack/react-router'
import { Calendar, Clock, MapPin, Sparkles, Target, Users } from 'lucide-react'
import FeatureGrid, { type Feature } from '@/components/FeatureGrid'

export const Route = createFileRoute('/about')({
  component: About,
})

function About() {
  const aboutFeatures: Feature[] = [
    {
      icon: <Calendar className='w-8 h-8 text-primary mb-4' />,
      title: 'Event Discovery',
      description: 'Browse through hundreds of developer events, from local meetups to international conferences'
    },
    {
      icon: <Users className='w-8 h-8 text-primary mb-4' />,
      title: 'Community Building',
      description: 'Connect with like-minded developers, mentors, and industry leaders in your field'
    },
    {
      icon: <Sparkles className='w-8 h-8 text-primary mb-4' />,
      title: 'Skill Development',
      description: 'Access workshops, talks, and hands-on sessions to enhance your technical skills'
    },
    {
      icon: <MapPin className='w-8 h-8 text-primary mb-4' />,
      title: 'Location Based',
      description: 'Find events happening near you or explore virtual events from around the world'
    },
    {
      icon: <Clock className='w-8 h-8 text-primary mb-4' />,
      title: 'Real-time Updates',
      description: 'Get instant notifications about event changes, new additions, and registration deadlines'
    },
    {
      icon: <Target className='w-8 h-8 text-primary mb-4' />,
      title: 'Personalized Matches',
      description: 'Receive event recommendations based on your interests, skills, and career goals'
    }
  ]

  return (
    <div className='min-h-screen'>
      <section className='py-12 px-4'>
        <div className='max-w-6xl mx-auto text-center space-y-6'>
          <h1 className='text-4xl md:text-5xl font-bold text-foreground'>
            About DevEvents
          </h1>

          <p className='text-xl text-muted-foreground max-w-3xl mx-auto'>
            We're on a mission to connect developers worldwide by making it easier to discover,
            attend, and organize meaningful tech events that foster growth and innovation.
          </p>
        </div>
      </section>

      <section className='py-16 px-4'>
        <div className='max-w-6xl mx-auto'>
          <div className='text-center mb-12'>
            <h2 className='text-3xl font-bold text-foreground mb-4'>
              Why Choose DevEvents?
            </h2>
            <p className='text-lg text-muted-foreground max-w-2xl mx-auto'>
              Everything you need to grow your developer career, all in one platform
            </p>
          </div>

          <FeatureGrid features={aboutFeatures} />
        </div>
      </section>

      <section className='py-16 px-4'>
        <div className='max-w-4xl mx-auto'>
          <div className='grid md:grid-cols-2 gap-8 items-center'>
            <div>
              <h2 className='text-3xl font-bold text-foreground mb-6'>
                Our Story
              </h2>
              <div className='space-y-4 text-muted-foreground'>
                <p>
                  DevEvents was born from a simple observation: developers thrive when they connect,
                  share knowledge, and learn from each other. But finding the right events at the
                  right time has always been a challenge.
                </p>
                <p>
                  We started as a small community project to track local meetups and have grown
                  into a comprehensive platform that serves developers across the globe. Our
                  commitment to fostering meaningful connections remains at the heart of everything we do.
                </p>
                <p>
                  Whether you're looking to learn new technologies, find your next opportunity,
                  or share your expertise with others, DevEvents is here to help you on your journey.
                </p>
              </div>
            </div>

            <div className='grid grid-cols-2 gap-6'>
              <div className='text-center p-6 border border-border rounded-xl'>
                <div className='text-3xl font-bold text-primary mb-2'>500+</div>
                <div className='text-sm text-muted-foreground'>Events Listed</div>
              </div>
              <div className='text-center p-6 border border-border rounded-xl'>
                <div className='text-3xl font-bold text-primary mb-2'>10K+</div>
                <div className='text-sm text-muted-foreground'>Active Developers</div>
              </div>
              <div className='text-center p-6 border border-border rounded-xl'>
                <div className='text-3xl font-bold text-primary mb-2'>50+</div>
                <div className='text-sm text-muted-foreground'>Countries</div>
              </div>
              <div className='text-center p-6 border border-border rounded-xl'>
                <div className='text-3xl font-bold text-primary mb-2'>100+</div>
                <div className='text-sm text-muted-foreground'>Communities</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
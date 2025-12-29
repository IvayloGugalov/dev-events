import { createFileRoute } from '@tanstack/react-router'
import { Calendar } from 'lucide-react'
import AnalyticsBarChart from '@/components/analytics/AnalyticsBarChart'
import AnalyticsLineChart from '@/components/analytics/AnalyticsLineChart'
import AnimatedCard from '@/components/analytics/AnimatedCard'
import ChartCard from '@/components/analytics/ChartCard'
import MetricCard from '@/components/analytics/MetricCard'
import { orpc } from '@/orpc/client'

export const Route = createFileRoute('/analytics')({
  loader: async ({ context }) => {
    return await context.queryClient.fetchQuery(
      orpc.analytics.getAnalytics.queryOptions({ days: 30 }),
    )
  },
  errorComponent: ({ error }) => <>Error - <p>{JSON.stringify(error)}</p></>,
  component: AnalyticsDashboard,
})

function AnalyticsDashboard() {
  const data = Route.useLoaderData()

  const getTrend = (change: number): 'up' | 'down' | 'neutral' => {
    if (change > 0) return 'up'
    if (change < 0) return 'down'
    return 'neutral'
  }

  const metrics = [
    {
      title: 'Total Views',
      value: data.summary.totalViews.toLocaleString(),
      change: data.summary.viewsChange,
      trend: getTrend(data.summary.viewsChange),
    },
    {
      title: 'Total Bookings',
      value: data.summary.totalBookings.toLocaleString(),
      change: data.summary.bookingsChange,
      trend: getTrend(data.summary.bookingsChange),
    },
    {
      title: 'Avg. Click-Through Rate',
      value: data.summary.avgCtr,
      change: data.summary.ctrChange,
      trend: getTrend(data.summary.ctrChange),
      unit: '%',
    },
  ]

  const lineCharts = [
    { metric: 'views' as const, color: 'var(--primary)', title: 'Views Trend' },
    { metric: 'bookings' as const, color: 'var(--primary)', title: 'Bookings Trend' },
  ]

  return (
    <div className='w-full'>
      {/* Header */}
      <header className='mb-8'>
        <div className='flex items-center justify-between'>
          <div>
            <h1 className='text-gradient text-4xl font-semibold'>Analytics Dashboard</h1>
            <p className='mt-2 text-sm text-light-200'>Track your event performance and insights</p>
          </div>
          <div className='flex items-center gap-2 text-sm text-light-200'>
            <Calendar className='h-4 w-4' />
            <span>Last 30 days</span>
          </div>
        </div>
      </header>

      {/* Metric Cards - Staggered Animation */}
      <div className='grid gap-6 sm:grid-cols-1 lg:grid-cols-3'>
        {metrics.map((metric, index) => (
          <AnimatedCard key={metric.title} delay={index * 100}>
            <MetricCard
              title={metric.title}
              value={metric.value}
              change={metric.change}
              trend={metric.trend}
              unit={metric.unit}
            />
          </AnimatedCard>
        ))}
      </div>

      {/* Charts Section */}
      <div className='mt-8 grid gap-6 lg:grid-cols-2'>
        {lineCharts.map((chart) => (
          <AnimatedCard key={chart.title} delay={300}>
            <ChartCard>
              <AnalyticsLineChart
                data={data.timeSeries}
                metric={chart.metric}
                color={chart.color}
                title={chart.title}
              />
            </ChartCard>
          </AnimatedCard>
        ))}
      </div>

      {/* Combined Bar Chart */}
      <AnimatedCard delay={300}>
        <ChartCard className='mt-6'>
          <AnalyticsBarChart data={data.timeSeries} title='Views vs Bookings Comparison' />
        </ChartCard>
      </AnimatedCard>

      {/* CTR Trend - Full Width */}
      <AnimatedCard delay={300}>
        <ChartCard className='mt-6'>
          <AnalyticsLineChart
            data={data.timeSeries}
            metric='ctr'
            color='#8b5cf6'
            title='Click-Through Rate Trend'
            unit='%'
          />
        </ChartCard>
      </AnimatedCard>

      {/* Footer */}
      <footer className='mt-8 border-t border-dark-200/50 pt-4'>
        <p className='text-xs text-light-200'>
          Last updated: {new Date(data.lastUpdated).toLocaleString('en-US')}
        </p>
      </footer>
    </div>
  )
}

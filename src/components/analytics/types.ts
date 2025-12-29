export interface MetricCardProps {
  title: string
  value: string | number
  change?: number
  trend?: 'up' | 'down' | 'neutral'
  unit?: string
}

export interface TimeSeriesData {
  date: string
  views: number
  bookings: number
  ctr: number
}

export interface AnalyticsData {
  summary: {
    totalViews: number
    totalBookings: number
    avgCtr: number
    viewsChange: number
    bookingsChange: number
    ctrChange: number
  }
  timeSeries: TimeSeriesData[]
  lastUpdated: string
}

export interface ChartConfig {
  color: string
  fill?: string
  strokeDasharray?: string
}

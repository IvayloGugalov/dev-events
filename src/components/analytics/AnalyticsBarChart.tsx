import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  type TooltipProps,
} from 'recharts'
import { BarChart3 } from 'lucide-react'
import type { NameType, ValueType } from 'recharts/types/component/DefaultTooltipContent'
import type { TimeSeriesData } from './types'

interface AnalyticsBarChartProps {
  data: TimeSeriesData[]
  title: string
}

const CustomTooltip = ({ active, payload, label }: TooltipProps<ValueType, NameType>) => {
  if (active && payload && payload.length) {
    const formatDate = (dateStr: string) => {
      const date = new Date(dateStr)
      return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
    }

    const formatValue = (value: number) => {
      return value.toLocaleString()
    }

    return (
      <div className='rounded-xl border border-dark-200/50 bg-dark-100 p-3 shadow-lg'>
        <p className='mb-2 text-sm font-semibold text-blue'>{formatDate(String(label))}</p>
        {payload.map((entry, index) => (
          <p key={index} className='text-sm text-white'>
            <span className='text-light-200'>
              {entry.name === 'views' ? 'Views' : entry.name === 'bookings' ? 'Bookings' : 'CTR %'}:
            </span>{' '}
            <span className='font-semibold'>{formatValue(Number(entry.value))}</span>
          </p>
        ))}
      </div>
    )
  }
  return null
}

const AnalyticsBarChart = ({ data, title }: AnalyticsBarChartProps) => {
  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr)
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
  }

  const formatValue = (value: number) => {
    return value.toLocaleString()
  }

  // Check if there's any meaningful data (views OR bookings)
  const hasData = data && data.some((item) => item.views > 0 || item.bookings > 0)

  if (!hasData) {
    return (
      <div className='flex h-[350px] w-full flex-col items-center justify-center'>
        <h3 className='mb-4 text-lg font-semibold text-gradient'>{title}</h3>
        <div className='flex flex-col items-center gap-3 text-light-200'>
          <BarChart3 className='h-12 w-12 opacity-50' />
          <p className='text-sm font-medium'>No data available</p>
          <p className='text-xs opacity-75'>No views or bookings recorded yet</p>
        </div>
      </div>
    )
  }

  return (
    <div className='h-[350px] w-full'>
      <h3 className='mb-4 text-lg font-semibold text-gradient'>{title}</h3>
      <ResponsiveContainer width='100%' height='100%'>
        <BarChart data={data} margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray='3 3' className='stroke-dark-200/30' />
          <XAxis
            dataKey='date'
            tickFormatter={formatDate}
            className='text-xs text-light-200'
            tick={{ fill: '#bdbdbd' }}
          />
          <YAxis
            tickFormatter={formatValue}
            className='text-xs text-light-200'
            tick={{ fill: '#bdbdbd' }}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend wrapperStyle={{ fontSize: '12px', color: '#bdbdbd' }} iconType='circle' />
          <Bar
            dataKey='views'
            fill='var(--primary)'
            radius={[4, 4, 0, 0]}
            animationDuration={1000}
          />
          <Bar
            dataKey='bookings'
            fill='var(--blue)'
            radius={[4, 4, 0, 0]}
            animationDuration={1000}
            animationBegin={200}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

export default AnalyticsBarChart

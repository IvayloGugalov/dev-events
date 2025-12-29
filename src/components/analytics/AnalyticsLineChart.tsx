import {
  LineChart,
  Line,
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

interface AnalyticsLineChartProps {
  data: TimeSeriesData[]
  metric: 'views' | 'bookings' | 'ctr'
  color: string
  title: string
  unit?: string
}

const CustomTooltip = ({
  active,
  payload,
  label,
  unit,
}: TooltipProps<ValueType, NameType> & { unit?: string }) => {
  if (active && payload && payload.length) {
    const formatDate = (dateStr: string) => {
      const date = new Date(dateStr)
      return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
    }

    const formatValue = (value: number) => {
      if (unit === '%') {
        return `${value.toFixed(1)}%`
      }
      return value.toLocaleString()
    }

    return (
      <div className='rounded-xl border border-dark-200/50 bg-dark-100 p-3 shadow-lg'>
        <p className='mb-2 text-sm font-semibold text-blue'>{formatDate(String(label))}</p>
        {payload.map((entry, index) => (
          <p key={index} className='text-sm text-white'>
            <span className='font-semibold'>{formatValue(Number(entry.value))}</span>
          </p>
        ))}
      </div>
    )
  }
  return null
}

const AnalyticsLineChart = ({ data, metric, color, title, unit = '' }: AnalyticsLineChartProps) => {
  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr)
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
  }

  const formatValue = (value: number) => {
    if (metric === 'ctr') {
      return `${value.toFixed(1)}%`
    }
    return value.toLocaleString()
  }

  // Check if there's any meaningful data
  const hasData = data && data.some((item) => item[metric] > 0)

  if (!hasData) {
    return (
      <div className='flex h-[300px] w-full flex-col items-center justify-center'>
        <h3 className='mb-4 text-lg font-semibold text-gradient'>{title}</h3>
        <div className='flex flex-col items-center gap-3 text-light-200'>
          <BarChart3 className='h-12 w-12 opacity-50' />
          <p className='text-sm font-medium'>No data available</p>
          <p className='text-xs opacity-75'>
            {metric === 'views' && 'No views recorded yet'}
            {metric === 'bookings' && 'No bookings made yet'}
            {metric === 'ctr' && 'Not enough data to calculate CTR'}
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className='h-[300px] w-full'>
      <h3 className='mb-4 text-lg font-semibold text-gradient'>{title}</h3>
      <ResponsiveContainer width='100%' height='100%'>
        <LineChart data={data} margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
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
          <Tooltip content={<CustomTooltip unit={unit} />} />
          <Legend wrapperStyle={{ fontSize: '12px', color: '#bdbdbd' }} iconType='circle' />
          <Line
            type='monotone'
            dataKey={metric}
            stroke={color}
            strokeWidth={2}
            dot={{ fill: '#0d161a', stroke: color, strokeWidth: 2, r: 4 }}
            activeDot={{ r: 6, strokeWidth: 0, fill: color, stroke: color }}
            animationDuration={1000}
            animationBegin={0}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}

export default AnalyticsLineChart

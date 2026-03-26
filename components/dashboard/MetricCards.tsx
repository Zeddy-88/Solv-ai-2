import type { AnalysisResult } from '@/types/analysis'
import { formatKRW, formatPercent, formatChange } from '@/utils/format'

type MetricCardsProps = {
  financials: AnalysisResult['financials']
}

type MetricCardProps = {
  label: string
  value: string
  change: number
  invertColor?: boolean // 증가가 나쁜 경우 (부채비율)
}

function MetricCard({ label, value, change, invertColor = false }: MetricCardProps) {
  const isPositive = change > 0
  const isGood = invertColor ? !isPositive : isPositive
  const colorClass = change === 0 ? 'text-gray-500' : isGood ? 'text-blue-600' : 'text-red-600'
  const arrow = change === 0 ? '' : isPositive ? '▲' : '▼'

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4">
      <p className="text-xs text-gray-500">{label}</p>
      <p className="text-base font-medium text-gray-900 mt-1">{value}</p>
      {change !== 0 && (
        <p className={`text-xs mt-1 ${colorClass}`}>
          {arrow} {formatChange(Math.abs(change))}
        </p>
      )}
    </div>
  )
}

export default function MetricCards({ financials }: MetricCardsProps) {
  const last = financials.years.length - 1
  const prev = last - 1

  const revenueChange =
    prev >= 0 && financials.revenue[prev] !== 0
      ? ((financials.revenue[last] - financials.revenue[prev]) / Math.abs(financials.revenue[prev])) * 100
      : 0

  const marginChange =
    prev >= 0 ? financials.operatingMargin[last] - financials.operatingMargin[prev] : 0

  const netIncomeChange =
    prev >= 0 && financials.netIncome[prev] !== 0
      ? ((financials.netIncome[last] - financials.netIncome[prev]) / Math.abs(financials.netIncome[prev])) * 100
      : 0

  const debtRatioChange =
    prev >= 0 ? financials.debtRatio[last] - financials.debtRatio[prev] : 0

  return (
    <div className="grid grid-cols-4 gap-3">
      <MetricCard
        label="연 매출"
        value={formatKRW(financials.revenue[last])}
        change={revenueChange}
      />
      <MetricCard
        label="영업이익률"
        value={formatPercent(financials.operatingMargin[last])}
        change={marginChange}
      />
      <MetricCard
        label="당기순이익"
        value={formatKRW(financials.netIncome[last])}
        change={netIncomeChange}
      />
      <MetricCard
        label="부채비율"
        value={formatPercent(financials.debtRatio[last])}
        change={debtRatioChange}
        invertColor
      />
    </div>
  )
}

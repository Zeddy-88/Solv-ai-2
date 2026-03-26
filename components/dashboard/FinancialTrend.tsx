import type { AnalysisResult } from '@/types/analysis'
import { formatKRW, formatPercent } from '@/utils/format'

type FinancialTrendProps = {
  financials: AnalysisResult['financials']
}

type RowConfig = {
  label: string
  values: (i: number) => string
  isBad: (cur: number, prev: number) => boolean
}

export default function FinancialTrend({ financials }: FinancialTrendProps) {
  const { years, revenue, operatingProfit, netIncome, operatingMargin, roe, debtRatio } = financials
  const count = years.length

  const rows: RowConfig[] = [
    {
      label: '매출 (억원)',
      values: (i) => formatKRW(revenue[i]),
      isBad: (cur, prev) => cur < prev,
    },
    {
      label: '영업이익 (백만원)',
      values: (i) => operatingProfit[i].toLocaleString('ko-KR'),
      isBad: (cur, prev) => cur < prev,
    },
    {
      label: '당기순이익 (백만원)',
      values: (i) => netIncome[i].toLocaleString('ko-KR'),
      isBad: (cur, prev) => cur < prev,
    },
    {
      label: '영업이익률 (%)',
      values: (i) => formatPercent(operatingMargin[i]),
      isBad: (cur, prev) => cur < prev,
    },
    {
      label: 'ROE (%)',
      values: (i) => formatPercent(roe[i]),
      isBad: (cur, prev) => cur < prev,
    },
    {
      label: '부채비율 (%)',
      values: (i) => formatPercent(debtRatio[i]),
      isBad: (cur, prev) => cur > prev,
    },
  ]

  const rawValues: Record<string, number[]> = {
    '매출 (억원)': revenue,
    '영업이익 (백만원)': operatingProfit,
    '당기순이익 (백만원)': netIncome,
    '영업이익률 (%)': operatingMargin,
    'ROE (%)': roe,
    '부채비율 (%)': debtRatio,
  }

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4">
      <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-3">3개년 재무 추이</p>
      <table className="w-full text-sm">
        <thead>
          <tr>
            <th className="text-left text-xs text-gray-500 font-normal pb-2">항목</th>
            {years.map((year, i) => (
              <th
                key={year}
                className={`text-right text-xs pb-2 ${i === count - 1 ? 'font-medium text-gray-900' : 'font-normal text-gray-500'}`}
              >
                {year}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => {
            const nums = rawValues[row.label]
            return (
              <tr key={row.label} className="border-t border-gray-100">
                <td className="py-1.5 text-xs text-gray-600">{row.label}</td>
                {years.map((year, i) => {
                  const isBad = i > 0 && row.isBad(nums[i], nums[i - 1])
                  return (
                    <td
                      key={year}
                      className={`py-1.5 text-right text-xs ${
                        isBad ? 'text-red-600' : i === count - 1 ? 'font-medium text-gray-900' : 'text-gray-700'
                      }`}
                    >
                      {row.values(i)}
                    </td>
                  )
                })}
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

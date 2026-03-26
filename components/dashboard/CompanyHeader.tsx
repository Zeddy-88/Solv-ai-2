import type { AnalysisResult } from '@/types/analysis'

type CompanyHeaderProps = {
  company: AnalysisResult['company']
  format: string
  createdAt: string
}

const FORMAT_LABEL: Record<string, string> = {
  cretop: 'CRETOP',
  nice: 'NICE BizLine',
  generic: '일반 재무제표',
}

export default function CompanyHeader({ company, format, createdAt }: CompanyHeaderProps) {
  const formatLabel = FORMAT_LABEL[format] ?? '일반 재무제표'
  const analysisDate = new Date(createdAt).toLocaleDateString('ko-KR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-lg font-medium text-gray-900">{company.name}</h1>
          <p className="text-xs text-gray-500 mt-0.5">{company.industry}</p>
          <p className="text-xs text-gray-500 mt-0.5">종업원 {company.employeeCount.toLocaleString('ko-KR')}명</p>
        </div>
        <div className="flex flex-col items-end gap-1.5">
          {company.creditGrade && (
            <span className="rounded-full px-2.5 py-0.5 text-xs font-medium bg-blue-50 text-blue-700">
              신용등급 {company.creditGrade}
            </span>
          )}
          {company.industryRank && (
            <span className="rounded-full px-2.5 py-0.5 text-xs font-medium bg-blue-50 text-blue-700">
              업계 {company.industryRank}위
            </span>
          )}
        </div>
      </div>
      <div className="mt-3 flex items-center gap-3 text-xs text-gray-400">
        <span>{analysisDate} 분석</span>
        <span>·</span>
        <span>{formatLabel}</span>
      </div>
    </div>
  )
}

import type { AnalysisResult } from '@/types/analysis'

type IssuesListProps = {
  issues: AnalysisResult['issues']
}

export default function IssuesList({ issues }: IssuesListProps) {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4">
      <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-3">핵심 이슈</p>
      {issues.length === 0 ? (
        <p className="text-sm text-gray-500">특별한 위험 이슈가 발견되지 않았습니다.</p>
      ) : (
        <div className="space-y-2">
          {issues.map((issue, i) => (
            <div
              key={i}
              className={`border-l-4 px-4 py-3 rounded-r-md ${
                issue.severity === 'critical'
                  ? 'border-red-400 bg-red-50'
                  : 'border-amber-400 bg-amber-50'
              }`}
            >
              <p
                className={`text-sm font-medium ${
                  issue.severity === 'critical' ? 'text-red-800' : 'text-amber-800'
                }`}
              >
                {issue.title}
                {issue.value && (
                  <span className="ml-2 text-xs font-normal opacity-70">{issue.value}</span>
                )}
              </p>
              <p
                className={`text-xs mt-0.5 ${
                  issue.severity === 'critical' ? 'text-red-700' : 'text-amber-700'
                }`}
              >
                {issue.description}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

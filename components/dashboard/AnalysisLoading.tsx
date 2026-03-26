'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAnalysisStatus } from '@/hooks/useAnalysisStatus'
import type { AnalysisStatus } from '@/types/analysis'

type AnalysisLoadingProps = {
  analysisId: string
  initialStatus: AnalysisStatus
}

const STATUS_MESSAGES: Record<AnalysisStatus, string> = {
  pending: '파일을 업로드하고 있어요...',
  processing: 'AI가 분석하고 있어요. 잠깐만 기다려주세요.',
  done: '분석 완료',
  error: '분석 중 문제가 발생했어요.',
}

export default function AnalysisLoading({ analysisId, initialStatus }: AnalysisLoadingProps) {
  const router = useRouter()
  const status = useAnalysisStatus(analysisId)
  const currentStatus = status ?? initialStatus

  useEffect(() => {
    if (currentStatus === 'done') {
      router.refresh()
    }
  }, [currentStatus, router])

  if (currentStatus === 'error') {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center mb-4">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
            <path d="M9 6v4M9 12.5h.01" stroke="#dc2626" strokeWidth="2" strokeLinecap="round" />
            <circle cx="9" cy="9" r="8" stroke="#dc2626" strokeWidth="1.5" />
          </svg>
        </div>
        <p className="text-sm font-medium text-gray-900 mb-1">분석 중 문제가 발생했어요.</p>
        <p className="text-xs text-gray-400 mb-4">파일을 다시 업로드하거나 잠시 후 시도해주세요.</p>
        <a href="/" className="text-sm text-blue-700 underline underline-offset-2">
          다시 시도
        </a>
      </div>
    )
  }

  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <div className="w-8 h-8 border-2 border-blue-700 border-t-transparent rounded-full animate-spin mb-4" />
      <p className="text-sm font-medium text-gray-700">{STATUS_MESSAGES[currentStatus]}</p>
      {currentStatus === 'processing' && (
        <p className="text-xs text-gray-400 mt-1">보통 30초~1분 정도 걸려요</p>
      )}
    </div>
  )
}

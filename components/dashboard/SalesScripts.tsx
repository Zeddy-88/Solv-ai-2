'use client'

import { useState } from 'react'
import type { AnalysisResult } from '@/types/analysis'

type SalesScriptsProps = {
  salesScripts: AnalysisResult['salesScripts']
}

type ScriptCardProps = {
  step: number
  tag: string
  text: string
  onCopy: (text: string) => void
}

function CopyIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect x="5" y="5" width="9" height="9" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M11 5V3.5A1.5 1.5 0 009.5 2h-7A1.5 1.5 0 001 3.5v7A1.5 1.5 0 002.5 12H4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  )
}

function ScriptCard({ step, tag, text, onCopy }: ScriptCardProps) {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4 relative">
      <div className="flex items-center gap-2 mb-2">
        <span className="text-xs font-medium text-gray-500">{step}단계</span>
        <span className="rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-600">
          {tag}
        </span>
      </div>
      <p className="text-xs text-gray-700 pr-6">{text}</p>
      <button
        onClick={() => onCopy(text)}
        className="absolute top-3 right-3 text-gray-400 hover:text-gray-600"
        aria-label="복사"
      >
        <CopyIcon />
      </button>
    </div>
  )
}

const STEPS = [
  { step: 1, tag: '오프닝', key: 'opening' },
  { step: 2, tag: '문제 구체화', key: 'problemDetail' },
  { step: 3, tag: '위기감 조성', key: 'urgency' },
  { step: 4, tag: '클로징', key: 'closing' },
] as const

export default function SalesScripts({ salesScripts }: SalesScriptsProps) {
  const [toastVisible, setToastVisible] = useState(false)

  const handleCopy = async (text: string) => {
    await navigator.clipboard.writeText(text)
    setToastVisible(true)
    setTimeout(() => setToastVisible(false), 2000)
  }

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4">
      <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-3">영업 추천 멘트</p>
      <div className="space-y-2">
        {STEPS.map(({ step, tag, key }) => (
          <ScriptCard
            key={key}
            step={step}
            tag={tag}
            text={salesScripts[key]}
            onCopy={handleCopy}
          />
        ))}
      </div>
      {toastVisible && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-xs px-4 py-2 rounded-full">
          복사됨
        </div>
      )}
    </div>
  )
}

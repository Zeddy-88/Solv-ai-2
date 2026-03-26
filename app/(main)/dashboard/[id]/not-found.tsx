import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <p className="text-sm font-medium text-gray-900 mb-1">분석 결과를 찾을 수 없습니다.</p>
      <p className="text-xs text-gray-400 mb-4">존재하지 않거나 접근 권한이 없는 분석입니다.</p>
      <Link href="/" className="text-sm text-blue-700 underline underline-offset-2">
        홈으로 돌아가기
      </Link>
    </div>
  )
}

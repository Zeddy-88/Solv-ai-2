import { notFound, redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import DashboardView from '@/components/dashboard/DashboardView'
import AnalysisLoading from '@/components/dashboard/AnalysisLoading'
import type { Analysis } from '@/types/analysis'

type Props = {
  params: Promise<{ id: string }>
}

export default async function DashboardPage({ params }: Props) {
  const { id } = await params
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) redirect('/auth/login')

  const { data: record } = await supabase
    .from('analyses')
    .select('*')
    .eq('id', id)
    .eq('user_id', user.id)
    .single()

  if (!record) notFound()

  const analysis = record as Analysis

  if (analysis.status !== 'done') {
    return <AnalysisLoading analysisId={id} initialStatus={analysis.status} />
  }

  return <DashboardView analysis={analysis} />
}

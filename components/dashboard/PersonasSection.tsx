import type { AnalysisResult, PersonaOpinion } from '@/types/analysis'

type PersonasSectionProps = {
  personas: AnalysisResult['personas']
}

type PersonaCardProps = {
  persona: PersonaOpinion
  bgClass: string
  textClass: string
  iconColor: string
}

function PersonaIcon({ color }: { color: string }) {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 22 22"
      fill="none"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="11" cy="8" r="4" fill={color} />
      <path d="M3 19c0-4.418 3.582-8 8-8s8 3.582 8 8" stroke={color} strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

function PersonaCard({ persona, bgClass, textClass, iconColor }: PersonaCardProps) {
  return (
    <div className={`${bgClass} border border-gray-200 rounded-lg p-4 flex flex-col`}>
      <div className="flex items-center gap-2 mb-1">
        <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center">
          <PersonaIcon color={iconColor} />
        </div>
        <div>
          <p className={`text-sm font-medium ${textClass}`}>{persona.name}</p>
          <p className="text-xs text-gray-500">{persona.role}</p>
        </div>
      </div>
      <p className="text-xs text-gray-700 mt-2 flex-1">{persona.opinion}</p>
      <p className={`text-sm font-medium mt-3 ${textClass}`}>{persona.keyPoint}</p>
    </div>
  )
}

export default function PersonasSection({ personas }: PersonasSectionProps) {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4">
      <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-3">4인 전문가 분석</p>
      <div className="grid grid-cols-2 gap-3">
        <PersonaCard
          persona={personas.financialConsultant}
          bgClass="bg-blue-50"
          textClass="text-blue-800"
          iconColor="#1d4ed8"
        />
        <PersonaCard
          persona={personas.salesExpert}
          bgClass="bg-green-50"
          textClass="text-green-800"
          iconColor="#166534"
        />
        <PersonaCard
          persona={personas.communicationExpert}
          bgClass="bg-purple-50"
          textClass="text-purple-800"
          iconColor="#6b21a8"
        />
        <PersonaCard
          persona={personas.psychologist}
          bgClass="bg-amber-50"
          textClass="text-amber-800"
          iconColor="#92400e"
        />
      </div>
      <div className="border-t border-gray-200 mt-4 pt-4">
        <p className="text-sm font-medium text-gray-700 mb-2">4인 전문가 통합 의견</p>
        <div className="bg-gray-50 rounded-lg p-4 text-sm text-gray-700 whitespace-pre-line">
          {personas.integrated}
        </div>
      </div>
    </div>
  )
}

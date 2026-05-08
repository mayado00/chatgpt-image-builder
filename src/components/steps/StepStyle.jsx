import { useBuilder } from '../../context/BuilderContext'
import { useI18n } from '../../i18n/index.jsx'
import styles from '../../data/styles'

const gradientMap = {
  minimalist: 'linear-gradient(135deg, #f3f4f6, #ffffff)',
  modern: 'linear-gradient(135deg, #334155, #0f172a)',
  vintage: 'linear-gradient(135deg, #fde68a, #fb923c)',
  neon: 'linear-gradient(135deg, #7c3aed, #ec4899)',
  elegant: 'linear-gradient(135deg, #fef3c7, #fbbf24)',
  pop: 'linear-gradient(135deg, #f87171, #fbbf24)',
  watercolor: 'linear-gradient(135deg, #bae6fd, #fbcfe8)',
  photo: 'linear-gradient(135deg, #4b5563, #1f2937)',
}

export default function StepStyle() {
  const { state, dispatch } = useBuilder()
  const { t } = useI18n()

  return (
    <div className="space-y-4">
      <div className="text-center mb-6">
        <h2 className="text-xl font-bold text-on-surface">{t('steps.style.title')}</h2>
        <p className="text-sm text-on-surface-variant mt-1">{t('steps.style.desc')}</p>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {styles.map(s => {
          const selected = state.style === s.id
          const isDark = ['modern', 'neon', 'photo'].includes(s.id)
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => dispatch({ type: 'SET_STYLE', payload: s.id })}
              className={`relative overflow-hidden rounded-2xl border-2 transition-all duration-200 aspect-[3/4] flex flex-col items-center justify-center gap-2 ${
                selected
                  ? 'border-primary-500 shadow-lg ring-2 ring-primary-200 scale-[1.02]'
                  : 'border-outline-variant hover:border-primary-300 hover:shadow-md hover:-translate-y-0.5'
              }`}
              style={{ background: gradientMap[s.id] }}
            >
              <span className="text-3xl">{s.icon}</span>
              <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                isDark ? 'text-white/90 bg-black/20' : 'text-gray-800 bg-white/60'
              }`}>
                {t(`styles.${s.id}.name`)}
              </span>
              {selected && (
                <div className="absolute top-2 right-2 w-5 h-5 rounded-full bg-primary-600 flex items-center justify-center">
                  <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}

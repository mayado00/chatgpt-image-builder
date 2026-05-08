import { useI18n } from '../../i18n/index.jsx'

const stepKeys = ['posterType', 'style', 'details', 'options', 'result']

export default function Stepper({ current }) {
  const { t } = useI18n()
  return (
    <div className="flex items-center justify-center gap-1 sm:gap-2 py-6">
      {stepKeys.map((key, i) => {
        const done = i < current
        const active = i === current
        return (
          <div key={key} className="flex items-center gap-1 sm:gap-2">
            <div className="flex flex-col items-center gap-1">
              <div className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center text-sm font-semibold transition-all duration-300 ${
                done ? 'bg-primary-600 text-white' :
                active ? 'bg-primary-100 text-primary-700 ring-2 ring-primary-400' :
                'bg-surface-container text-on-surface-variant'
              }`}>
                {done ? (
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                ) : i + 1}
              </div>
              <span className={`text-xs font-medium hidden sm:block transition-colors ${
                active ? 'text-primary-700' : 'text-on-surface-variant'
              }`}>
                {t(`steps.${key}.title`)}
              </span>
            </div>
            {i < stepKeys.length - 1 && (
              <div className={`w-6 sm:w-12 h-0.5 rounded-full transition-colors mb-4 sm:mb-5 ${
                done ? 'bg-primary-400' : 'bg-outline-variant'
              }`} />
            )}
          </div>
        )
      })}
    </div>
  )
}

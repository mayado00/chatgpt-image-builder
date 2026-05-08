import { useBuilder } from '../../context/BuilderContext'
import { useI18n } from '../../i18n/index.jsx'

const fields = ['title', 'subtitle', 'date', 'time', 'venue', 'organizer', 'extra']

export default function StepDetails() {
  const { state, dispatch } = useBuilder()
  const { t } = useI18n()

  const update = (key, value) => dispatch({ type: 'SET_DETAILS', payload: { [key]: value } })

  return (
    <div className="space-y-4">
      <div className="text-center mb-6">
        <h2 className="text-xl font-bold text-on-surface">{t('steps.details.title')}</h2>
        <p className="text-sm text-on-surface-variant mt-1">{t('steps.details.desc')}</p>
      </div>
      <div className="bg-surface rounded-2xl border border-outline-variant shadow-sm p-5 sm:p-6 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {fields.map(f => (
            <div key={f} className={f === 'extra' ? 'sm:col-span-2' : ''}>
              <label className="block text-sm font-medium text-on-surface mb-1.5">{t(`details.${f}`)}</label>
              <input
                type="text"
                className="w-full px-4 py-3 bg-surface border border-outline rounded-xl text-on-surface placeholder:text-on-surface-variant/60 focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-200 transition-all duration-150"
                placeholder={t(`details.${f}Placeholder`)}
                value={state.details[f]}
                onChange={e => update(f, e.target.value)}
              />
            </div>
          ))}
        </div>
        <div>
          <label className="block text-sm font-medium text-on-surface mb-1.5">{t('details.description')}</label>
          <textarea
            className="w-full px-4 py-3 bg-surface border border-outline rounded-xl text-on-surface placeholder:text-on-surface-variant/60 focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-200 transition-all duration-150 min-h-[100px] resize-y"
            placeholder={t(`details.descriptionPlaceholder`)}
            value={state.details.description}
            onChange={e => update('description', e.target.value)}
          />
        </div>
      </div>
    </div>
  )
}

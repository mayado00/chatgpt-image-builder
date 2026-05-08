import { useBuilder } from '../../context/BuilderContext'
import { useI18n } from '../../i18n/index.jsx'
import SelectCard from '../ui/SelectCard'
import posterTypes from '../../data/posterTypes'

export default function StepPosterType() {
  const { state, dispatch } = useBuilder()
  const { t } = useI18n()

  return (
    <div className="space-y-4">
      <div className="text-center mb-6">
        <h2 className="text-xl font-bold text-on-surface">{t('steps.posterType.title')}</h2>
        <p className="text-sm text-on-surface-variant mt-1">{t('steps.posterType.desc')}</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {posterTypes.map(pt => (
          <SelectCard
            key={pt.id}
            icon={pt.icon}
            title={t(`posterTypes.${pt.id}.name`)}
            desc={t(`posterTypes.${pt.id}.desc`)}
            selected={state.posterType === pt.id}
            onClick={() => dispatch({ type: 'SET_POSTER_TYPE', payload: pt.id })}
            color={pt.color}
          />
        ))}
      </div>
    </div>
  )
}

import { useBuilder } from '../../context/BuilderContext'
import { useI18n } from '../../i18n/index.jsx'
import { colorSchemes, sizes, layouts, textPlacements } from '../../data/presets'
import ColorPalette from '../ui/ColorPalette'

const sizeIcons = {
  portrait_2x3: { w: 20, h: 30 },
  square: { w: 26, h: 26 },
  story: { w: 16, h: 28 },
  landscape: { w: 32, h: 18 },
  a4: { w: 21, h: 30 },
}

export default function StepOptions() {
  const { state, dispatch } = useBuilder()
  const { t } = useI18n()
  const opts = state.options
  const setOpt = (key, val) => dispatch({ type: 'SET_OPTIONS', payload: { [key]: val } })

  return (
    <div className="space-y-6">
      <div className="text-center mb-2">
        <h2 className="text-xl font-bold text-on-surface">{t('steps.options.title')}</h2>
        <p className="text-sm text-on-surface-variant mt-1">{t('steps.options.desc')}</p>
      </div>

      {/* Color Scheme */}
      <div className="bg-surface rounded-2xl border border-outline-variant shadow-sm p-5">
        <h3 className="block text-sm font-medium text-on-surface mb-3 text-base">{t('options.colorScheme')}</h3>
        <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
          {colorSchemes.map(cs => (
            <ColorPalette
              key={cs.id}
              colors={cs.colors}
              label={t(`colorSchemes.${cs.id}`)}
              selected={opts.colorScheme === cs.id}
              onClick={() => setOpt('colorScheme', cs.id)}
            />
          ))}
        </div>
        {opts.colorScheme === 'custom' && (
          <input
            type="text"
            className="w-full px-4 py-3 bg-surface border border-outline rounded-xl text-on-surface placeholder:text-on-surface-variant/60 focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-200 transition-all duration-150 mt-3"
            placeholder="e.g. navy blue, gold, white"
            value={opts.customColors}
            onChange={e => setOpt('customColors', e.target.value)}
          />
        )}
      </div>

      {/* Size */}
      <div className="bg-surface rounded-2xl border border-outline-variant shadow-sm p-5">
        <h3 className="block text-sm font-medium text-on-surface mb-3 text-base">{t('options.size')}</h3>
        <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
          {sizes.map(s => (
            <button
              key={s.id}
              type="button"
              onClick={() => setOpt('size', s.id)}
              className={`flex flex-col items-center gap-2 p-3 rounded-xl border-2 transition-all ${
                opts.size === s.id
                  ? 'border-primary-500 bg-primary-50'
                  : 'border-outline-variant hover:border-primary-300'
              }`}
            >
              <div className="flex items-center justify-center h-10">
                <div
                  className={`border-2 rounded-sm ${opts.size === s.id ? 'border-primary-500' : 'border-on-surface-variant/40'}`}
                  style={{ width: sizeIcons[s.id].w, height: sizeIcons[s.id].h }}
                />
              </div>
              <span className="text-xs font-medium text-center leading-tight">{t(`sizes.${s.id}`)}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Layout & Text Placement */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-surface rounded-2xl border border-outline-variant shadow-sm p-5">
          <h3 className="block text-sm font-medium text-on-surface mb-3 text-base">{t('options.layout')}</h3>
          <div className="flex flex-wrap gap-2">
            {layouts.map(l => (
              <button
                key={l}
                type="button"
                onClick={() => setOpt('layout', l)}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium border transition-all ${
                  opts.layout === l
                    ? 'border-primary-500 bg-primary-100 text-primary-700'
                    : 'border-outline-variant text-on-surface-variant hover:border-primary-300'
                }`}
              >
                {t(`layouts.${l}`)}
              </button>
            ))}
          </div>
        </div>
        <div className="bg-surface rounded-2xl border border-outline-variant shadow-sm p-5">
          <h3 className="block text-sm font-medium text-on-surface mb-3 text-base">{t('options.textPlacement')}</h3>
          <div className="flex flex-wrap gap-2">
            {textPlacements.map(tp => (
              <button
                key={tp}
                type="button"
                onClick={() => setOpt('textPlacement', tp)}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium border transition-all ${
                  opts.textPlacement === tp
                    ? 'border-primary-500 bg-primary-100 text-primary-700'
                    : 'border-outline-variant text-on-surface-variant hover:border-primary-300'
                }`}
              >
                {t(`textPlacements.${tp}`)}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Mood */}
      <div className="bg-surface rounded-2xl border border-outline-variant shadow-sm p-5">
        <label className="block text-sm font-medium text-on-surface mb-1.5 text-base">{t('options.mood')}</label>
        <input
          type="text"
          className="w-full px-4 py-3 bg-surface border border-outline rounded-xl text-on-surface placeholder:text-on-surface-variant/60 focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-200 transition-all duration-150"
          placeholder={t('options.moodPlaceholder')}
          value={opts.mood}
          onChange={e => setOpt('mood', e.target.value)}
        />
      </div>
    </div>
  )
}

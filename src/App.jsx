import { I18nProvider } from './i18n/index.jsx'
import { BuilderProvider, useBuilder } from './context/BuilderContext'
import { useI18n } from './i18n/index.jsx'
import Header from './components/layout/Header'
import Stepper from './components/ui/Stepper'
import StepPosterType from './components/steps/StepPosterType'
import StepStyle from './components/steps/StepStyle'
import StepDetails from './components/steps/StepDetails'
import StepOptions from './components/steps/StepOptions'
import StepResult from './components/steps/StepResult'
import { generatePrompt } from './utils/promptGenerator'

const TOTAL_STEPS = 5

function StepContent({ step }) {
  switch (step) {
    case 0: return <StepPosterType />
    case 1: return <StepStyle />
    case 2: return <StepDetails />
    case 3: return <StepOptions />
    case 4: return <StepResult />
    default: return null
  }
}

function Builder() {
  const { state, dispatch } = useBuilder()
  const { t, lang } = useI18n()
  const { step } = state

  const canNext = () => {
    if (step === 0) return !!state.posterType
    if (step === 1) return !!state.style
    return true
  }

  const handleNext = () => {
    if (step === 3) {
      const prompt = generatePrompt(state, lang)
      dispatch({ type: 'SET_PROMPT', payload: prompt })
    }
    dispatch({ type: 'SET_STEP', payload: Math.min(step + 1, TOTAL_STEPS - 1) })
  }

  const handlePrev = () => {
    dispatch({ type: 'SET_STEP', payload: Math.max(step - 1, 0) })
  }

  const handleReset = () => dispatch({ type: 'RESET' })

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 max-w-3xl mx-auto w-full px-4 pb-32">
        {step === 0 && (
          <div className="text-center pt-8 pb-2">
            <h1 className="text-2xl sm:text-3xl font-bold text-on-surface">{t('app.title')}</h1>
            <p className="text-on-surface-variant mt-2 text-sm sm:text-base">{t('app.subtitle')}</p>
          </div>
        )}
        <Stepper current={step} />
        <div className="animate-[fadeIn_0.3s_ease-out]" key={step}>
          <StepContent step={step} />
        </div>
      </main>

      {/* Bottom Nav */}
      <div className="fixed bottom-0 inset-x-0 bg-surface/90 backdrop-blur-lg border-t border-outline-variant">
        <div className="max-w-3xl mx-auto px-4 py-3 flex items-center justify-between">
          <div>
            {step > 0 && step < TOTAL_STEPS - 1 && (
              <button type="button" onClick={handlePrev} className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-surface text-on-surface font-medium rounded-xl border border-outline hover:bg-surface-container active:scale-[0.98] transition-all duration-150 text-sm">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                </svg>
                {t('nav.prev')}
              </button>
            )}
            {step === TOTAL_STEPS - 1 && (
              <button type="button" onClick={handleReset} className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-surface text-on-surface font-medium rounded-xl border border-outline hover:bg-surface-container active:scale-[0.98] transition-all duration-150 text-sm">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                {t('app.reset')}
              </button>
            )}
          </div>
          <div>
            {step < TOTAL_STEPS - 1 && (
              <button
                type="button"
                onClick={handleNext}
                disabled={!canNext()}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-primary-600 text-white font-semibold rounded-xl hover:bg-primary-700 active:scale-[0.98] transition-all duration-150 disabled:opacity-40 disabled:pointer-events-none text-sm"
              >
                {step === 3 ? t('nav.generate') : t('nav.next')}
                {step < 3 && (
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                )}
                {step === 3 && (
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                )}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <I18nProvider>
      <BuilderProvider>
        <Builder />
      </BuilderProvider>
    </I18nProvider>
  )
}

import { useState } from 'react'
import { useBuilder } from '../../context/BuilderContext'
import { useI18n } from '../../i18n/index.jsx'

export default function StepResult() {
  const { state, dispatch } = useBuilder()
  const { t } = useI18n()
  const [copied, setCopied] = useState(false)
  const [editing, setEditing] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(state.generatedPrompt)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      const ta = document.createElement('textarea')
      ta.value = state.generatedPrompt
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      document.body.removeChild(ta)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  return (
    <div className="space-y-5">
      <div className="text-center mb-2">
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-green-100 mb-3">
          <svg className="w-7 h-7 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h2 className="text-xl font-bold text-on-surface">{t('result.title')}</h2>
      </div>

      <div className="bg-surface rounded-2xl border border-outline-variant shadow-sm p-5">
        <div className="flex items-center justify-between mb-3">
          <label className="block text-sm font-medium text-on-surface text-base">{t('result.promptLabel')}</label>
          <button
            type="button"
            onClick={() => setEditing(!editing)}
            className="text-xs text-primary-600 hover:text-primary-700 font-medium"
          >
            {t('result.editPrompt')}
          </button>
        </div>
        {editing ? (
          <textarea
            className="w-full px-4 py-3 bg-surface border border-outline rounded-xl text-on-surface focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-200 transition-all duration-150 min-h-[240px] resize-y font-mono text-sm leading-relaxed"
            value={state.generatedPrompt}
            onChange={e => dispatch({ type: 'SET_PROMPT', payload: e.target.value })}
          />
        ) : (
          <div className="bg-surface-dim rounded-xl p-4 text-sm leading-relaxed text-on-surface whitespace-pre-wrap font-mono max-h-[400px] overflow-y-auto">
            {state.generatedPrompt}
          </div>
        )}
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <button
          type="button"
          onClick={handleCopy}
          className={`flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 font-semibold rounded-xl transition-all duration-200 ${
            copied
              ? 'bg-green-600 text-white'
              : 'bg-primary-600 text-white hover:bg-primary-700 active:scale-[0.98]'
          }`}
        >
          {copied ? (
            <>
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
              {t('result.copied')}
            </>
          ) : (
            <>
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
              {t('result.copy')}
            </>
          )}
        </button>
        <a
          href="https://chatgpt.com"
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-surface text-on-surface font-medium rounded-xl border border-outline hover:bg-surface-container active:scale-[0.98] transition-all duration-150 text-center"
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
            <path d="M22.282 9.821a5.985 5.985 0 00-.516-4.91 6.046 6.046 0 00-6.51-2.9A6.065 6.065 0 0011.5.5a6.046 6.046 0 00-5.693 3.99A5.985 5.985 0 001.5 8.412a6.046 6.046 0 00.744 7.093 5.985 5.985 0 00.516 4.911 6.046 6.046 0 006.51 2.9 6.065 6.065 0 003.73 1.684 6.046 6.046 0 005.693-3.99 5.985 5.985 0 004.307-3.906 6.046 6.046 0 00-.718-7.283z"/>
          </svg>
          {t('result.openChatGPT')}
        </a>
      </div>

      <div className="flex items-start gap-3 bg-amber-50 border border-amber-200 rounded-xl p-4">
        <span className="text-amber-500 mt-0.5 flex-shrink-0">
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </span>
        <p className="text-sm text-amber-800 leading-relaxed">{t('result.tip')}</p>
      </div>
    </div>
  )
}

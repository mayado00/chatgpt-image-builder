import { useI18n } from '../../i18n/index.jsx'

export default function Header() {
  const { lang, toggleLang, t } = useI18n()
  return (
    <header className="sticky top-0 z-50 bg-surface/80 backdrop-blur-lg border-b border-outline-variant">
      <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-primary-600 flex items-center justify-center text-white font-bold text-lg">P</div>
          <h1 className="text-lg font-bold text-on-surface hidden sm:block">{t('app.title')}</h1>
        </div>
        <button
          onClick={toggleLang}
          className="px-3 py-1.5 text-sm font-medium rounded-lg border border-outline hover:bg-surface-container transition-colors"
        >
          {lang === 'ko' ? 'EN' : '한국어'}
        </button>
      </div>
    </header>
  )
}

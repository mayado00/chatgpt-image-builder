export default function SelectCard({ icon, title, desc, selected, onClick, color }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`w-full text-left p-4 rounded-2xl border-2 transition-all duration-200 ${
        selected
          ? 'border-primary-500 bg-primary-50 shadow-md ring-2 ring-primary-200'
          : 'border-outline-variant bg-surface hover:border-primary-300 hover:shadow-sm hover:-translate-y-0.5'
      }`}
    >
      <div className="flex items-start gap-3">
        <span className="text-2xl flex-shrink-0 mt-0.5" role="img">{icon}</span>
        <div className="min-w-0">
          <p className={`font-semibold text-sm ${selected ? 'text-primary-700' : 'text-on-surface'}`}>{title}</p>
          <p className="text-xs text-on-surface-variant mt-0.5 leading-relaxed">{desc}</p>
        </div>
        {selected && (
          <div className="ml-auto flex-shrink-0">
            <div className="w-5 h-5 rounded-full bg-primary-600 flex items-center justify-center">
              <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </div>
          </div>
        )}
      </div>
    </button>
  )
}

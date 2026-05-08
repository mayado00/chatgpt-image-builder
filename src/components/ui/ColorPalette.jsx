export default function ColorPalette({ colors, selected, onClick, label }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex flex-col items-center gap-2 p-3 rounded-xl border-2 transition-all duration-200 ${
        selected
          ? 'border-primary-500 bg-primary-50 shadow-md'
          : 'border-outline-variant bg-surface hover:border-primary-300'
      }`}
    >
      <div className="flex gap-0.5">
        {colors.length > 0 ? colors.map((c, i) => (
          <div key={i} className="w-5 h-5 rounded-full border border-black/10" style={{ backgroundColor: c }} />
        )) : (
          <div className="w-5 h-5 rounded-full border-2 border-dashed border-on-surface-variant flex items-center justify-center text-xs">+</div>
        )}
      </div>
      <span className={`text-xs font-medium ${selected ? 'text-primary-700' : 'text-on-surface-variant'}`}>{label}</span>
    </button>
  )
}

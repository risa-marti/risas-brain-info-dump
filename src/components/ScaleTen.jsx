export default function ScaleTen({ label, value, onChange, lowLabel = 'low', highLabel = 'high' }) {
  const id = `scale-${label.replace(/\s+/g, '-').toLowerCase()}`
  return (
    <div>
      <div className="flex items-baseline justify-between mb-1">
        <label htmlFor={id} className="font-medium text-plum">{label}</label>
        <span className="text-2xl font-display text-rose">{value}<span className="text-sm text-plum/50 font-body"> / 10</span></span>
      </div>
      <input
        id={id}
        type="range"
        min={1}
        max={10}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full accent-rose"
      />
      <div className="flex justify-between text-xs text-plum/50 mt-1">
        <span>{lowLabel}</span>
        <span>{highLabel}</span>
      </div>
    </div>
  )
}

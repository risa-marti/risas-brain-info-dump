export default function MoodScale({ label = 'Mood', value, onChange, max = 20, baseline = 10 }) {
  return (
    <div>
      <div className="flex items-baseline justify-between mb-1">
        <label htmlFor="mood-slider" className="font-medium text-plum">{label}</label>
        <span className="text-2xl font-display text-rose">
          {value}
          <span className="text-sm text-plum/50 font-body"> / {max}</span>
        </span>
      </div>
      <input
        id="mood-slider"
        type="range"
        min={0}
        max={max}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full accent-rose"
      />
      <div className="flex justify-between text-xs text-plum/50 mt-1">
        <span>0</span>
        <span>{baseline} · baseline</span>
        <span>{max}</span>
      </div>
    </div>
  )
}

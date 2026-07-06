// Keeping this to a consistent word bank (with a custom escape hatch) means
// the stats view can actually count "how often does X show up" instead of
// dealing with dozens of one-off spellings of the same feeling.
export const EMOTION_WORDS = [
  'happy', 'content', 'calm', 'hopeful', 'proud', 'grateful',
  'anxious', 'overwhelmed', 'sad', 'numb', 'irritable', 'angry',
  'lonely', 'tired', 'restless', 'ashamed', 'guilty', 'scared',
  'motivated', 'bored'
]

export default function EmotionPicker({ label, value, onChange }) {
  const isCustom = value && !EMOTION_WORDS.includes(value)
  const id = `emotion-${label.replace(/\s+/g, '-').toLowerCase()}`

  return (
    <div>
      <label htmlFor={id} className="font-medium text-plum block mb-1">{label}</label>
      <select
        id={id}
        className="w-full rounded-xl border border-rose-pale bg-white px-3 py-2 text-plum"
        value={isCustom ? 'custom' : value}
        onChange={(e) => {
          if (e.target.value === 'custom') onChange('')
          else onChange(e.target.value)
        }}
      >
        <option value="" disabled>choose one…</option>
        {EMOTION_WORDS.map((w) => (
          <option key={w} value={w}>{w}</option>
        ))}
        <option value="custom">something else…</option>
      </select>
      {(isCustom || value === '') && (
        <input
          type="text"
          placeholder="type your own"
          className="mt-2 w-full rounded-xl border border-rose-pale bg-white px-3 py-2 text-plum"
          value={isCustom ? value : ''}
          onChange={(e) => onChange(e.target.value)}
        />
      )}
    </div>
  )
}

import { useEffect, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { db, queueWrite } from '../db.js'
import { syncNow } from '../lib/sync.js'
import { todayString } from '../hooks/useEntries.js'
import MoodScale from '../components/MoodScale.jsx'
import ScaleTen from '../components/ScaleTen.jsx'
import EmotionPicker from '../components/EmotionPicker.jsx'

const empty = (date) => ({
  entry_date: date,
  medication_taken: false,
  diary: '',
  mood: 10,
  primary_emotion: '',
  secondary_emotion: '',
  urges: false,
  urges_description: '',
  intrusive_thought_severity: 1,
  coping_strategies: '',
  exercise: false,
  context_notes: ''
})

export default function EveningLog() {
  const [params] = useSearchParams()
  const date = params.get('date') || todayString()
  const [form, setForm] = useState(empty(date))
  const [saved, setSaved] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    db.cache_evening.get(date).then((existing) => {
      if (existing) setForm(existing)
      else setForm(empty(date))
    })
  }, [date])

  function set(field, value) {
    setForm((f) => ({ ...f, [field]: value }))
    setSaved(false)
  }

  async function handleSave(e) {
    e.preventDefault()
    await queueWrite('evening_entries', { ...form, updated_at: new Date().toISOString() })
    syncNow()
    setSaved(true)
    setTimeout(() => navigate('/'), 600)
  }

  return (
    <form onSubmit={handleSave} className="space-y-5 pt-2">
      <h2 className="text-xl font-display font-semibold">evening check-in</h2>
      <p className="text-sm text-plum/50">{date}</p>

      <ToggleRow label="Took meds today" checked={form.medication_taken} onChange={(v) => set('medication_taken', v)} />

      <div>
        <label className="font-medium text-plum block mb-1">How was today? (short diary)</label>
        <textarea
          rows={4}
          value={form.diary}
          onChange={(e) => set('diary', e.target.value)}
          className="w-full rounded-xl border border-rose-pale bg-white px-3 py-2"
        />
      </div>

      <MoodScale value={form.mood} onChange={(v) => set('mood', v)} />

      <EmotionPicker label="Primary emotion" value={form.primary_emotion} onChange={(v) => set('primary_emotion', v)} />
      <EmotionPicker label="Secondary emotion" value={form.secondary_emotion} onChange={(v) => set('secondary_emotion', v)} />

      <ToggleRow label="Exercise / movement today" checked={form.exercise} onChange={(v) => set('exercise', v)} />

      <div>
        <label className="font-medium text-plum block mb-1">Coping strategies used</label>
        <input
          type="text"
          placeholder="e.g. breathing exercise, called a friend"
          value={form.coping_strategies}
          onChange={(e) => set('coping_strategies', e.target.value)}
          className="w-full rounded-xl border border-rose-pale bg-white px-3 py-2"
        />
      </div>

      <ScaleTen label="Intrusive thought severity today" value={form.intrusive_thought_severity} onChange={(v) => set('intrusive_thought_severity', v)} lowLabel="barely there" highLabel="constant" />

      <ToggleRow label="Any urges today" checked={form.urges} onChange={(v) => set('urges', v)} />
      {form.urges && (
        <div>
          <label className="font-medium text-plum block mb-1">Describe briefly</label>
          <textarea
            rows={3}
            value={form.urges_description}
            onChange={(e) => set('urges_description', e.target.value)}
            className="w-full rounded-xl border border-coral/40 bg-white px-3 py-2"
          />
        </div>
      )}

      <div>
        <label className="font-medium text-plum block mb-1">Anything notable? (optional)</label>
        <input
          type="text"
          placeholder="appointment, argument, good news…"
          value={form.context_notes}
          onChange={(e) => set('context_notes', e.target.value)}
          className="w-full rounded-xl border border-rose-pale bg-white px-3 py-2"
        />
      </div>

      <button type="submit" className="w-full rounded-xl bg-rose text-white py-3 font-medium">
        {saved ? 'saved ✓' : 'save evening check-in'}
      </button>
    </form>
  )
}

function ToggleRow({ label, checked, onChange }) {
  return (
    <label className="flex items-center justify-between py-1 cursor-pointer">
      <span className="font-medium text-plum">{label}</span>
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="w-5 h-5 accent-rose"
      />
    </label>
  )
}

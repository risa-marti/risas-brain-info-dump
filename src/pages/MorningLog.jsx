import { useEffect, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { db } from '../db.js'
import { queueWrite } from '../db.js'
import { syncNow } from '../lib/sync.js'
import { todayString } from '../hooks/useEntries.js'
import MoodScale from '../components/MoodScale.jsx'
import ScaleTen from '../components/ScaleTen.jsx'
import EmotionPicker from '../components/EmotionPicker.jsx'

const empty = (date) => ({
  entry_date: date,
  sleep_quality: 5,
  hours_slept: 7,
  todo: '',
  mood: 10,
  primary_emotion: '',
  secondary_emotion: '',
  energy: 5
})

export default function MorningLog() {
  const [params] = useSearchParams()
  const date = params.get('date') || todayString()
  const [form, setForm] = useState(empty(date))
  const [saved, setSaved] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    db.cache_morning.get(date).then((existing) => {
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
    await queueWrite('morning_entries', { ...form, updated_at: new Date().toISOString() })
    syncNow()
    setSaved(true)
    setTimeout(() => navigate('/'), 600)
  }

  return (
    <form onSubmit={handleSave} className="space-y-5 pt-2">
      <h2 className="text-xl font-display font-semibold">morning check-in</h2>
      <p className="text-sm text-plum/50">{date}</p>

      <ScaleTen label="Sleep quality" value={form.sleep_quality} onChange={(v) => set('sleep_quality', v)} lowLabel="rough" highLabel="great" />

      <div>
        <label className="font-medium text-plum block mb-1">Hours slept</label>
        <input
          type="number" step="0.5" min="0" max="24"
          value={form.hours_slept}
          onChange={(e) => set('hours_slept', Number(e.target.value))}
          className="w-full rounded-xl border border-rose-pale bg-white px-3 py-2"
        />
      </div>

      <ScaleTen label="Energy" value={form.energy} onChange={(v) => set('energy', v)} lowLabel="flat" highLabel="wired" />

      <MoodScale value={form.mood} onChange={(v) => set('mood', v)} />

      <EmotionPicker label="Primary emotion" value={form.primary_emotion} onChange={(v) => set('primary_emotion', v)} />
      <EmotionPicker label="Secondary emotion" value={form.secondary_emotion} onChange={(v) => set('secondary_emotion', v)} />

      <div>
        <label className="font-medium text-plum block mb-1">To-do for the day</label>
        <textarea
          rows={3}
          value={form.todo}
          onChange={(e) => set('todo', e.target.value)}
          className="w-full rounded-xl border border-rose-pale bg-white px-3 py-2"
        />
      </div>

      <button type="submit" className="w-full rounded-xl bg-rose text-white py-3 font-medium">
        {saved ? 'saved ✓' : 'save morning check-in'}
      </button>
    </form>
  )
}

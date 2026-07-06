import { useMemo, useState } from 'react'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'
import { useEntries } from '../hooks/useEntries.js'

export default function History() {
  const { morning, evening } = useEntries()
  const [range, setRange] = useState(14)

  const chartData = useMemo(() => buildChartData(morning, evening, range), [morning, evening, range])
  const flagged = useMemo(() => buildFlaggedList(morning, evening), [morning, evening])

  return (
    <div className="pt-4 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-display font-semibold">history</h2>
        <button onClick={() => exportCsv(morning, evening)} className="text-sm text-rose font-medium underline underline-offset-2">
          export CSV
        </button>
      </div>

      <div className="flex gap-2">
        {[7, 14, 30, 90].map((n) => (
          <button
            key={n}
            onClick={() => setRange(n)}
            className={`px-3 py-1 rounded-full text-sm ${range === n ? 'bg-rose text-white' : 'bg-rose-pale text-plum/70'}`}
          >
            {n}d
          </button>
        ))}
      </div>

      <div className="bg-white rounded-2xl p-3 border border-rose-pale">
        <p className="text-sm font-medium text-plum/70 mb-2">mood over time</p>
        <ResponsiveContainer width="100%" height={180}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#F3D6E6" />
            <XAxis dataKey="date" tick={{ fontSize: 10 }} />
            <YAxis domain={[0, 20]} tick={{ fontSize: 10 }} />
            <Tooltip />
            <Line type="monotone" dataKey="morningMood" stroke="#FFB4CE" strokeWidth={2} dot={false} name="morning" connectNulls />
            <Line type="monotone" dataKey="eveningMood" stroke="#FF6FA5" strokeWidth={2} dot={false} name="evening" connectNulls />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-white rounded-2xl p-3 border border-rose-pale">
        <p className="text-sm font-medium text-plum/70 mb-2">sleep quality</p>
        <ResponsiveContainer width="100%" height={140}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#F3D6E6" />
            <XAxis dataKey="date" tick={{ fontSize: 10 }} />
            <YAxis domain={[0, 10]} tick={{ fontSize: 10 }} />
            <Tooltip />
            <Line type="monotone" dataKey="sleepQuality" stroke="#8FBFA0" strokeWidth={2} dot={false} connectNulls />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-white rounded-2xl p-3 border border-rose-pale">
        <p className="text-sm font-medium text-plum/70 mb-2">intrusive thought severity</p>
        <ResponsiveContainer width="100%" height={140}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#F3D6E6" />
            <XAxis dataKey="date" tick={{ fontSize: 10 }} />
            <YAxis domain={[0, 10]} tick={{ fontSize: 10 }} />
            <Tooltip />
            <Line type="monotone" dataKey="intrusiveSeverity" stroke="#E4756B" strokeWidth={2} dot={false} connectNulls />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div>
        <p className="text-sm font-medium text-plum/70 mb-2">flagged days</p>
        {flagged.length === 0 && <p className="text-sm text-plum/40">nothing flagged — good sign</p>}
        <div className="space-y-2">
          {flagged.map((f) => (
            <div key={f.date} className="rounded-xl border border-coral bg-coral/5 p-3 text-sm">
              <p className="font-medium">{f.date}</p>
              {f.urges && <p>urges reported{f.urges_description ? `: ${f.urges_description}` : ''}</p>}
              {f.intrusive_thought_severity >= 7 && <p>intrusive thought severity: {f.intrusive_thought_severity}/10</p>}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function buildChartData(morning, evening, range) {
  const days = []
  for (let i = range - 1; i >= 0; i--) {
    const d = new Date()
    d.setDate(d.getDate() - i)
    const dateStr = d.toLocaleDateString('en-CA')
    const m = morning.find((x) => x.entry_date === dateStr)
    const e = evening.find((x) => x.entry_date === dateStr)
    days.push({
      date: dateStr.slice(5), // MM-DD
      morningMood: m?.mood ?? null,
      eveningMood: e?.mood ?? null,
      sleepQuality: m?.sleep_quality ?? null,
      intrusiveSeverity: e?.intrusive_thought_severity ?? null
    })
  }
  return days
}

function buildFlaggedList(morning, evening) {
  return evening
    .filter((e) => e.urges || e.intrusive_thought_severity >= 7)
    .sort((a, b) => (a.entry_date < b.entry_date ? 1 : -1))
}

function exportCsv(morning, evening) {
  const rows = [['time_of_day', 'date', ...Object.keys({
    sleep_quality: 1, hours_slept: 1, todo: 1, mood: 1, primary_emotion: 1, secondary_emotion: 1, energy: 1,
    medication_taken: 1, diary: 1, urges: 1, urges_description: 1, intrusive_thought_severity: 1,
    coping_strategies: 1, exercise: 1, context_notes: 1
  })]]

  const allFields = rows[0].slice(2)
  morning.forEach((m) => rows.push(['morning', m.entry_date, ...allFields.map((f) => csvSafe(m[f]))]))
  evening.forEach((e) => rows.push(['evening', e.entry_date, ...allFields.map((f) => csvSafe(e[f]))]))

  const csv = rows.map((r) => r.join(',')).join('\n')
  const blob = new Blob([csv], { type: 'text/csv' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `risas-brain-info-dump-${new Date().toLocaleDateString('en-CA')}.csv`
  a.click()
  URL.revokeObjectURL(url)
}

function csvSafe(value) {
  if (value === undefined || value === null) return ''
  const str = String(value).replace(/"/g, '""')
  return /[,"\n]/.test(str) ? `"${str}"` : str
}

import { Link } from 'react-router-dom'
import { useEntries, todayString } from '../hooks/useEntries.js'
import MoodBlob from '../components/MoodBlob.jsx'

export default function Dashboard({ isOwner }) {
  const { morning, evening } = useEntries()
  const today = todayString()
  const todaysMorning = morning.find((m) => m.entry_date === today)
  const todaysEvening = evening.find((e) => e.entry_date === today)
  const latestMood = todaysEvening?.mood ?? todaysMorning?.mood ?? 10

  return (
    <div className="pt-4 space-y-6">
      <div className="flex flex-col items-center gap-3">
        <MoodBlob mood={latestMood} />
        <p className="text-sm text-plum/60">
          {todaysMorning || todaysEvening ? "today, so far" : "nothing logged yet today"}
        </p>
      </div>

      <Card title="morning check-in" done={!!todaysMorning}>
        {todaysMorning ? (
          <Summary rows={[
            ['sleep', `${todaysMorning.sleep_quality}/10 · ${todaysMorning.hours_slept}h`],
            ['energy', `${todaysMorning.energy}/10`],
            ['mood', `${todaysMorning.mood}/20`],
            ['feeling', [todaysMorning.primary_emotion, todaysMorning.secondary_emotion].filter(Boolean).join(', ')]
          ]} />
        ) : (
          isOwner ? <Link to="/morning" className="text-rose font-medium">+ log this morning</Link> : <Empty />
        )}
      </Card>

      <Card title="evening check-in" done={!!todaysEvening} flagged={todaysEvening?.urges || todaysEvening?.intrusive_thought_severity >= 7}>
        {todaysEvening ? (
          <Summary rows={[
            ['meds taken', todaysEvening.medication_taken ? 'yes' : 'no'],
            ['mood', `${todaysEvening.mood}/20`],
            ['feeling', [todaysEvening.primary_emotion, todaysEvening.secondary_emotion].filter(Boolean).join(', ')],
            ['intrusive thoughts', `${todaysEvening.intrusive_thought_severity}/10`],
            ['urges', todaysEvening.urges ? 'yes' : 'no']
          ]} />
        ) : (
          isOwner ? <Link to="/evening" className="text-rose font-medium">+ log this evening</Link> : <Empty />
        )}
      </Card>
    </div>
  )
}

function Card({ title, children, done, flagged }) {
  return (
    <div className={`rounded-2xl p-4 bg-white border ${flagged ? 'border-coral' : 'border-rose-pale'}`}>
      <div className="flex items-center justify-between mb-2">
        <h3 className="font-display font-semibold">{title}</h3>
        {done && <span className="text-xs text-sage">✓ logged</span>}
      </div>
      {children}
    </div>
  )
}

function Summary({ rows }) {
  return (
    <dl className="text-sm space-y-1">
      {rows.map(([k, v]) => v && (
        <div key={k} className="flex justify-between">
          <dt className="text-plum/50">{k}</dt>
          <dd className="text-plum font-medium">{v}</dd>
        </div>
      ))}
    </dl>
  )
}

function Empty() {
  return <p className="text-sm text-plum/40">not logged yet</p>
}

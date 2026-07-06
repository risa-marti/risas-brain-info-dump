import { useLiveQuery } from 'dexie-react-hooks'
import { db } from '../db.js'

// All reads in the app go through here. The data itself is a mirror of
// Supabase (kept fresh by lib/sync.js) so this is effectively "read from
// the database" from the UI's point of view, just via a local, offline-safe
// copy rather than a network call on every render.
export function useEntries() {
  const morning = useLiveQuery(() => db.cache_morning.orderBy('entry_date').reverse().toArray(), [], [])
  const evening = useLiveQuery(() => db.cache_evening.orderBy('entry_date').reverse().toArray(), [], [])
  return { morning: morning ?? [], evening: evening ?? [] }
}

export function todayString() {
  return new Date().toLocaleDateString('en-CA') // YYYY-MM-DD, local time
}

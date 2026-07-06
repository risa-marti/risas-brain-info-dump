import Dexie from 'dexie'

// This is NOT the source of truth. Supabase (Postgres) is the permanent
// record. This local database exists for two reasons only:
//   1. pending_writes — a waiting room for entries logged while offline,
//      which get pushed to Supabase the moment there's a connection again.
//   2. cache_morning / cache_evening — a read-only mirror of the last
//      successful pull from Supabase, so the app (and the parents' view)
//      still shows something sensible with no signal.
export const db = new Dexie('risasBrainInfoDump')

db.version(1).stores({
  pending_writes: '++id, table_name, entry_date, created_at',
  cache_morning: 'entry_date, updated_at',
  cache_evening: 'entry_date, updated_at',
  meta: 'key'
})

export async function queueWrite(tableName, payload) {
  await db.pending_writes.add({
    table_name: tableName,
    entry_date: payload.entry_date,
    payload,
    created_at: new Date().toISOString()
  })
  // Optimistically update the local cache immediately so the UI reflects
  // the change even before it reaches the server.
  const cacheTable = tableName === 'morning_entries' ? db.cache_morning : db.cache_evening
  await cacheTable.put({ ...payload, _pending: true, updated_at: new Date().toISOString() })
}

export async function getLastSyncedAt() {
  const row = await db.meta.get('last_synced_at')
  return row?.value ?? null
}

export async function setLastSyncedAt(iso) {
  await db.meta.put({ key: 'last_synced_at', value: iso })
}

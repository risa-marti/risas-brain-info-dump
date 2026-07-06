import { supabase } from '../supabaseClient.js'
import { db, setLastSyncedAt } from '../db.js'

let syncing = false

/**
 * Push anything logged while offline up to Supabase, then pull the latest
 * data back down into the local cache. Safe to call repeatedly — it's a
 * no-op if there's nothing pending and nothing has changed.
 */
export async function syncNow() {
  if (syncing || !navigator.onLine) return
  syncing = true
  try {
    await pushPendingWrites()
    await pullLatestData()
    await setLastSyncedAt(new Date().toISOString())
  } catch (err) {
    // Sync failures are expected sometimes (flaky connection). Leave the
    // queue intact — it'll retry next time.
    console.warn('Sync attempt failed, will retry later:', err.message)
  } finally {
    syncing = false
  }
}

async function pushPendingWrites() {
  const pending = await db.pending_writes.orderBy('created_at').toArray()
  for (const item of pending) {
    const { error } = await supabase
      .from(item.table_name)
      .upsert(item.payload, { onConflict: 'entry_date' })
    if (error) {
      // Stop on the first failure (likely offline again, or auth expired)
      // rather than burning through the whole queue against a dead connection.
      throw error
    }
    await db.pending_writes.delete(item.id)
  }
}

async function pullLatestData() {
  const [{ data: morning, error: mErr }, { data: evening, error: eErr }] = await Promise.all([
    supabase.from('morning_entries').select('*').order('entry_date', { ascending: false }),
    supabase.from('evening_entries').select('*').order('entry_date', { ascending: false })
  ])
  if (mErr) throw mErr
  if (eErr) throw eErr

  await db.transaction('rw', db.cache_morning, db.cache_evening, async () => {
    await db.cache_morning.clear()
    await db.cache_evening.clear()
    if (morning?.length) await db.cache_morning.bulkPut(morning)
    if (evening?.length) await db.cache_evening.bulkPut(evening)
  })
}

export function startSyncLoop() {
  syncNow()
  window.addEventListener('online', syncNow)
  // Also retry periodically in case 'online' doesn't fire reliably
  // (some mobile browsers are inconsistent about this event).
  setInterval(syncNow, 60_000)
}

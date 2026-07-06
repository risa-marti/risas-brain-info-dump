import { useEffect, useState } from 'react'
import { supabase } from '../supabaseClient.js'

export function useAuth() {
  const [session, setSession] = useState(null)
  const [role, setRole] = useState(null) // 'owner' | 'viewer' | null
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session)
      if (data.session) fetchRole(data.session.user.id)
      else setLoading(false)
    })

    const { data: listener } = supabase.auth.onAuthStateChange((_event, newSession) => {
      setSession(newSession)
      if (newSession) fetchRole(newSession.user.id)
      else {
        setRole(null)
        setLoading(false)
      }
    })

    return () => listener.subscription.unsubscribe()
  }, [])

  async function fetchRole(userId) {
    const { data } = await supabase.from('profiles').select('role, display_name').eq('id', userId).single()
    setRole(data?.role ?? null)
    setLoading(false)
  }

  return {
    session,
    role,
    isOwner: role === 'owner',
    loading,
    signOut: () => supabase.auth.signOut()
  }
}

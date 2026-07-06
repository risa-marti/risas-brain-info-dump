import { useState } from 'react'
import { supabase } from '../supabaseClient.js'
import MoodBlob from '../components/MoodBlob.jsx'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) setError(error.message)
    setLoading(false)
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 gap-6">
      <MoodBlob mood={10} size={110} />
      <div className="text-center">
        <h1 className="text-2xl font-display font-semibold">risa's brain info dump</h1>
        <p className="text-plum/60 text-sm mt-1">a quiet place to keep track</p>
      </div>
      <form onSubmit={handleSubmit} className="w-full max-w-xs space-y-3">
        <input
          type="email"
          placeholder="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full rounded-xl border border-rose-pale bg-white px-4 py-3"
        />
        <input
          type="password"
          placeholder="password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full rounded-xl border border-rose-pale bg-white px-4 py-3"
        />
        {error && <p className="text-coral text-sm">{error}</p>}
        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-xl bg-rose text-white py-3 font-medium disabled:opacity-60"
        >
          {loading ? 'signing in…' : 'sign in'}
        </button>
      </form>
      <p className="text-xs text-plum/40 text-center max-w-xs">
        Accounts are set up in advance for Risa and her parents — there's no self-signup here.
      </p>
    </div>
  )
}

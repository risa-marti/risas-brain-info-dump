import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './hooks/useAuth.js'
import Layout from './components/Layout.jsx'
import Login from './pages/Login.jsx'
import Dashboard from './pages/Dashboard.jsx'
import History from './pages/History.jsx'
import MorningLog from './pages/MorningLog.jsx'
import EveningLog from './pages/EveningLog.jsx'
import MoodBlob from './components/MoodBlob.jsx'

export default function App() {
  const { session, isOwner, loading, signOut } = useAuth()

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <MoodBlob mood={10} size={80} />
      </div>
    )
  }

  if (!session) return <Login />

  return (
    <Layout isOwner={isOwner} onSignOut={signOut}>
      <Routes>
        <Route path="/" element={<Dashboard isOwner={isOwner} />} />
        <Route path="/history" element={<History />} />
        {isOwner && <Route path="/morning" element={<MorningLog />} />}
        {isOwner && <Route path="/evening" element={<EveningLog />} />}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  )
}

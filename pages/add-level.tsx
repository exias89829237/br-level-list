import { useSession, signIn, signOut } from 'next-auth/react'
import { useState } from 'react'
import axios from 'axios'

export default function AddLevel() {
  const { data: session } = useSession()
  const [name, setName] = useState('')
  const [difficulty, setDifficulty] = useState('')
  const [description, setDescription] = useState('')
  const [msg, setMsg] = useState('')

  const admin = process.env.NEXT_PUBLIC_ADMIN_GITHUB_USERNAME || ''
  const isAdmin = session && (session as any).user && (session as any).user.login === admin

  if (!session) {
    return (
      <div style={{ padding: 24 }}>
        <h1>Add Level</h1>
        <p>You must sign in with GitHub to add levels.</p>
        <button onClick={() => signIn('github')}>Sign in with GitHub</button>
      </div>
    )
  }

  if (!isAdmin) {
    return (
      <div style={{ padding: 24 }}>
        <h1>Forbidden</h1>
        <p>You are signed in but not the configured admin ({admin}).</p>
        <div style={{ marginTop: 12 }}>
          <button onClick={() => signOut()}>Sign out</button>
        </div>
      </div>
    )
  }

  async function handleSubmit(e: any) {
    e.preventDefault()
    setMsg('')
    try {
      const res = await axios.post('/api/levels', { name, difficulty, description })
      setMsg('Level added: ' + res.data.name)
      setName('')
      setDifficulty('')
      setDescription('')
    } catch (err: any) {
      setMsg(err?.response?.data?.error || 'Error')
    }
  }

  return (
    <div style={{ padding: 24 }}>
      <h1>Add Level</h1>
      <p>Signed in as {(session as any).user.login} — you are the admin.</p>
      <form onSubmit={handleSubmit} style={{ maxWidth: 600 }}>
        <div style={{ marginBottom: 8 }}>
          <label>Level name</label>
          <br />
          <input value={name} onChange={(e) => setName(e.target.value)} required style={{ width: '100%' }} />
        </div>
        <div style={{ marginBottom: 8 }}>
          <label>Difficulty</label>
          <br />
          <input value={difficulty} onChange={(e) => setDifficulty(e.target.value)} required style={{ width: '100%' }} />
        </div>
        <div style={{ marginBottom: 8 }}>
          <label>Description</label>
          <br />
          <textarea value={description} onChange={(e) => setDescription(e.target.value)} style={{ width: '100%' }} />
        </div>
        <button type="submit">Add Level</button>
      </form>
      {msg && <p style={{ marginTop: 12 }}>{msg}</p>}
    </div>
  )
}

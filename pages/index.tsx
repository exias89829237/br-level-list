import { useEffect, useState } from 'react'
import axios from 'axios'

type Level = {
  id: number
  name: string
  difficulty: string
  description?: string
}

export default function Home() {
  const [levels, setLevels] = useState<Level[]>([])

  useEffect(() => {
    axios.get('/api/levels').then((res) => setLevels(res.data))
  }, [])

  return (
    <div style={{ padding: 24, fontFamily: 'Arial, sans-serif' }}>
      <h1>Levels</h1>
      <p>
        This is a minimal level list. Add levels via the protected <a href="/add-level">Add Level</a> page
      </p>
      <ul>
        {levels.map((l) => (
          <li key={l.id} style={{ marginBottom: 12 }}>
            <strong>{l.name}</strong> — {l.difficulty}
            <div style={{ fontSize: 13, color: '#555' }}>{l.description}</div>
          </li>
        ))}
      </ul>
    </div>
  )
}

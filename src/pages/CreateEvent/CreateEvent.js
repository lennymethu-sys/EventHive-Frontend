import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../../utils/api'

function CreateEvent() {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [date, setDate] = useState('')
  const [location, setLocation] = useState('')
  const [capacity, setCapacity] = useState(100)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  async function handleSubmit(e) {
    e.preventDefault()
    try {
      await api.post('/events', { title, description, date, location, capacity })
      navigate('/dashboard')
    } catch (err) {
      setError('Failed to create event. Please try again.')
    }
  }

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Create New Event</h2>
        {error && <p style={styles.error}>{error}</p>}
        <form onSubmit={handleSubmit} style={styles.form}>
          <input type="text" placeholder="Event Title" value={title} onChange={e => setTitle(e.target.value)} style={styles.input} required />
          <textarea placeholder="Description" value={description} onChange={e => setDescription(e.target.value)} style={styles.textarea} rows={4} />
          <input type="text" placeholder="Date (e.g. 2026-08-01)" value={date} onChange={e => setDate(e.target.value)} style={styles.input} required />
          <input type="text" placeholder="Location" value={location} onChange={e => setLocation(e.target.value)} style={styles.input} required />
          <input type="number" placeholder="Capacity" value={capacity} onChange={e => setCapacity(e.target.value)} style={styles.input} />
          <button type="submit" style={styles.button}>Create Event</button>
        </form>
      </div>
    </div>
  )
}

const styles = {
  container: { display: 'flex', justifyContent: 'center', padding: '2rem', background: '#f5f5f5', minHeight: '90vh' },
  card: { background: '#fff', padding: '2rem', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)', width: '100%', maxWidth: '500px' },
  title: { fontSize: '1.5rem', color: '#1a1a2e', marginBottom: '1.5rem' },
  form: { display: 'flex', flexDirection: 'column', gap: '1rem' },
  input: { padding: '0.75rem', borderRadius: '4px', border: '1px solid #ddd', fontSize: '1rem' },
  textarea: { padding: '0.75rem', borderRadius: '4px', border: '1px solid #ddd', fontSize: '1rem', resize: 'vertical' },
  button: { padding: '0.75rem', background: '#e94560', color: '#fff', border: 'none', borderRadius: '4px', fontSize: '1rem', cursor: 'pointer' },
  error: { color: '#e94560', marginBottom: '1rem' }
}

export default CreateEvent

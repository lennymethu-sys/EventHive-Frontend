import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import api from '../../utils/api'

function EventDetail() {
  const { id } = useParams()
  const [event, setEvent] = useState(null)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [registered, setRegistered] = useState(false)

  useEffect(() => {
    api.get(`/events/${id}`).then(res => setEvent(res.data)).catch(err => console.log(err))
    api.get('/tickets').then(res => {
      const already = res.data.find(t => String(t.event_id) === String(id))
      if (already) setRegistered(true)
    }).catch(() => {})
  }, [id])

  async function handleRegister() {
    if (registered) {
      setError('You are already registered for this event.')
      return
    }
    try {
      await api.post('/tickets', { event_id: id })
      setMessage('Successfully registered! Check My Tickets.')
      setRegistered(true)
      setError('')
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to register. Please login first.')
    }
  }

  if (!event) return <p style={{ padding: '2rem' }}>Loading...</p>

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>{event.title}</h2>
        <p style={styles.organizer}>👤 Organized by {event.organizer_name}</p>
        <p style={styles.desc}>{event.description}</p>
        <p style={styles.detail}>📅 {event.date}</p>
        <p style={styles.detail}>📍 {event.location}</p>
        <p style={styles.detail}>🎟️ Capacity: {event.capacity}</p>
        {message && <p style={styles.success}>{message}</p>}
        {error && <p style={styles.error}>{error}</p>}
        <button
          onClick={handleRegister}
          style={registered ? styles.btnDisabled : styles.btn}
          disabled={registered}
        >
          {registered ? 'Already Registered ✓' : 'Register for Event'}
        </button>
      </div>
    </div>
  )
}

const styles = {
  container: { padding: '2rem', display: 'flex', justifyContent: 'center' },
  card: { background: '#fff', border: '1px solid #eee', borderRadius: '8px', padding: '2rem', maxWidth: '600px', width: '100%', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' },
  title: { fontSize: '1.8rem', color: '#1a1a2e', marginBottom: '0.5rem' },
  organizer: { color: '#e94560', fontSize: '0.9rem', marginBottom: '1rem', fontWeight: '500' },
  desc: { color: '#444', marginBottom: '1rem', lineHeight: '1.6' },
  detail: { color: '#666', marginBottom: '0.5rem' },
  success: { color: '#2f855a', background: '#f0fff4', border: '1px solid #68d391', borderRadius: '4px', padding: '0.75rem', margin: '1rem 0' },
  error: { color: '#e94560', margin: '1rem 0' },
  btn: { background: '#e94560', color: '#fff', border: 'none', padding: '0.75rem 2rem', borderRadius: '4px', fontSize: '1rem', cursor: 'pointer', marginTop: '1rem' },
  btnDisabled: { background: '#ccc', color: '#fff', border: 'none', padding: '0.75rem 2rem', borderRadius: '4px', fontSize: '1rem', cursor: 'not-allowed', marginTop: '1rem' }
}

export default EventDetail

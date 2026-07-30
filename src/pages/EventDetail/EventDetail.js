import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import api from '../../utils/api'

function EventDetail() {
  const { id } = useParams()
  const [event, setEvent] = useState(null)
  const [message, setMessage] = useState('')

  useEffect(() => {
    api.get(`/events/${id}`).then(res => setEvent(res.data)).catch(err => console.log(err))
  }, [id])

  async function handleRegister() {
    try {
      await api.post('/tickets', { event_id: id })
      setMessage('Successfully registered! Check My Tickets.')
    } catch (err) {
      setMessage('Failed to register. Please login first.')
    }
  }

  if (!event) return <p style={{ padding: '2rem' }}>Loading...</p>

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>{event.title}</h2>
        <p style={styles.desc}>{event.description}</p>
        <p style={styles.detail}>📅 {event.date}</p>
        <p style={styles.detail}>📍 {event.location}</p>
        <p style={styles.detail}>🎟️ Capacity: {event.capacity}</p>
        {message && <p style={styles.message}>{message}</p>}
        <button onClick={handleRegister} style={styles.btn}>Register for Event</button>
      </div>
    </div>
  )
}

const styles = {
  container: { padding: '2rem', display: 'flex', justifyContent: 'center' },
  card: { background: '#fff', border: '1px solid #eee', borderRadius: '8px', padding: '2rem', maxWidth: '600px', width: '100%', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' },
  title: { fontSize: '1.8rem', color: '#1a1a2e', marginBottom: '1rem' },
  desc: { color: '#444', marginBottom: '1rem', lineHeight: '1.6' },
  detail: { color: '#666', marginBottom: '0.5rem' },
  message: { color: '#e94560', margin: '1rem 0' },
  btn: { background: '#e94560', color: '#fff', border: 'none', padding: '0.75rem 2rem', borderRadius: '4px', fontSize: '1rem', cursor: 'pointer', marginTop: '1rem' }
}

export default EventDetail

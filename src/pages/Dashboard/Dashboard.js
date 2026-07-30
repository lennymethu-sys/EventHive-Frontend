import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
// import { useAuth } from '../../context/AuthContext'
import api from '../../utils/api'

function Dashboard() {
  const [events, setEvents] = useState([])
  // const { user } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    api.get('/events').then(res => setEvents(res.data)).catch(err => console.log(err))
  }, [])

  async function handleDelete(id) {
    try {
      await api.delete(`/events/${id}`)
      setEvents(events.filter(e => e.id !== id))
    } catch (err) {
      console.log(err)
    }
  }

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2 style={styles.title}>Dashboard</h2>
        <button onClick={() => navigate('/events/create')} style={styles.btn}>+ Create Event</button>
      </div>
      <div style={styles.grid}>
        {events.length === 0 ? (
          <p>No events yet. Create your first event!</p>
        ) : (
          events.map(event => (
            <div key={event.id} style={styles.card}>
              <h3 style={styles.cardTitle}>{event.title}</h3>
              <p style={styles.cardText}>📅 {event.date}</p>
              <p style={styles.cardText}>📍 {event.location}</p>
              <div style={styles.actions}>
                <button onClick={() => navigate(`/events/${event.id}`)} style={styles.viewBtn}>View</button>
                <button onClick={() => handleDelete(event.id)} style={styles.deleteBtn}>Delete</button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

const styles = {
  container: { padding: '2rem' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' },
  title: { fontSize: '1.8rem', color: '#1a1a2e' },
  btn: { background: '#e94560', color: '#fff', border: 'none', padding: '0.75rem 1.5rem', borderRadius: '4px', cursor: 'pointer' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem' },
  card: { background: '#fff', border: '1px solid #eee', borderRadius: '8px', padding: '1.5rem', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' },
  cardTitle: { fontSize: '1.2rem', color: '#1a1a2e', marginBottom: '0.5rem' },
  cardText: { color: '#666', fontSize: '0.9rem', marginBottom: '0.3rem' },
  actions: { display: 'flex', gap: '0.5rem', marginTop: '1rem' },
  viewBtn: { background: '#1a1a2e', color: '#fff', border: 'none', padding: '0.5rem 1rem', borderRadius: '4px', cursor: 'pointer' },
  deleteBtn: { background: '#e94560', color: '#fff', border: 'none', padding: '0.5rem 1rem', borderRadius: '4px', cursor: 'pointer' }
}

export default Dashboard

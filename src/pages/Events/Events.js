import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../../utils/api'

function Events() {
  const [events, setEvents] = useState([])
  const navigate = useNavigate()

  useEffect(() => {
    api.get('/events').then(res => setEvents(res.data)).catch(err => console.log(err))
  }, [])

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>All Events</h2>
      <div style={styles.grid}>
        {events.length === 0 ? (
          <p>No events found.</p>
        ) : (
          events.map(event => (
            <div key={event.id} style={styles.card} onClick={() => navigate(`/events/${event.id}`)}>
              <h3 style={styles.cardTitle}>{event.title}</h3>
              <p style={styles.cardText}>{event.description}</p>
              <p style={styles.cardText}>📅 {event.date}</p>
              <p style={styles.cardText}>📍 {event.location}</p>
              <p style={styles.cardText}>🎟️ Capacity: {event.capacity}</p>
              <p style={styles.organizer}>👤 {event.organizer_name}</p>
              <button style={styles.cardBtn}>View Details</button>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

const styles = {
  container: { padding: '2rem' },
  title: { fontSize: '1.8rem', color: '#1a1a2e', marginBottom: '1.5rem' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem' },
  card: { background: '#fff', border: '1px solid #eee', borderRadius: '8px', padding: '1.5rem', cursor: 'pointer', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' },
  cardTitle: { fontSize: '1.2rem', color: '#1a1a2e', marginBottom: '0.5rem' },
  cardText: { color: '#666', fontSize: '0.9rem', marginBottom: '0.3rem' },
  organizer: { color: '#e94560', fontSize: '0.85rem', marginTop: '0.5rem', fontWeight: '500' },
  cardBtn: { marginTop: '1rem', background: '#e94560', color: '#fff', border: 'none', padding: '0.5rem 1rem', borderRadius: '4px', cursor: 'pointer' }
}

export default Events

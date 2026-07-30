import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../../utils/api'

function Home() {
  const [events, setEvents] = useState([])
  const navigate = useNavigate()

  useEffect(() => {
    api.get('/events').then(res => setEvents(res.data)).catch(err => console.log(err))
  }, [])

  return (
    <div style={styles.container}>
      <div style={styles.hero}>
        <h1 style={styles.heroTitle}>Discover Amazing Events in Nairobi</h1>
        <p style={styles.heroSub}>Find and register for the best events around you</p>
        <button onClick={() => navigate('/events')} style={styles.heroBtn}>Browse Events</button>
      </div>
      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>Featured Events</h2>
        <div style={styles.grid}>
          {events.length === 0 ? (
            <p style={styles.empty}>No events yet. Check back soon!</p>
          ) : (
            events.slice(0, 3).map(event => (
              <div key={event.id} style={styles.card} onClick={() => navigate(`/events/${event.id}`)}>
                <h3 style={styles.cardTitle}>{event.title}</h3>
                <p style={styles.cardText}>{event.date}</p>
                <p style={styles.cardText}>{event.location}</p>
                <button style={styles.cardBtn}>View Details</button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}

const styles = {
  container: { fontFamily: 'sans-serif' },
  hero: { background: '#1a1a2e', color: '#fff', padding: '4rem 2rem', textAlign: 'center' },
  heroTitle: { fontSize: '2.5rem', marginBottom: '1rem' },
  heroSub: { fontSize: '1.2rem', color: '#ccc', marginBottom: '2rem' },
  heroBtn: { background: '#e94560', color: '#fff', border: 'none', padding: '0.75rem 2rem', borderRadius: '4px', fontSize: '1rem', cursor: 'pointer' },
  section: { padding: '3rem 2rem' },
  sectionTitle: { fontSize: '1.8rem', marginBottom: '1.5rem', color: '#1a1a2e' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem' },
  card: { background: '#fff', border: '1px solid #eee', borderRadius: '8px', padding: '1.5rem', cursor: 'pointer', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' },
  cardTitle: { fontSize: '1.2rem', color: '#1a1a2e', marginBottom: '0.5rem' },
  cardText: { color: '#666', fontSize: '0.9rem', marginBottom: '0.3rem' },
  cardBtn: { marginTop: '1rem', background: '#e94560', color: '#fff', border: 'none', padding: '0.5rem 1rem', borderRadius: '4px', cursor: 'pointer' },
  empty: { color: '#666', fontSize: '1rem' }
}

export default Home

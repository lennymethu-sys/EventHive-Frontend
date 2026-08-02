import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import api from '../../utils/api'

function Dashboard() {
  const [events, setEvents] = useState([])
  const [selectedEvent, setSelectedEvent] = useState(null)
  const [registrations, setRegistrations] = useState([])
  const { user } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    api.get('/events').then(res => {
      const myEvents = res.data.filter(e => e.organizer_id === user?.id)
      setEvents(myEvents)
    }).catch(err => console.log(err))
  }, [user])

  async function handleDelete(id) {
    try {
      await api.delete(`/events/${id}`)
      setEvents(events.filter(e => e.id !== id))
      if (selectedEvent?.id === id) {
        setSelectedEvent(null)
        setRegistrations([])
      }
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to delete event')
    }
  }

  async function viewRegistrations(event) {
    setSelectedEvent(event)
    try {
      const res = await api.get(`/tickets/event/${event.id}`)
      setRegistrations(res.data)
    } catch (err) {
      console.log(err)
    }
  }

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2 style={styles.title}>My Events</h2>
        <button onClick={() => navigate('/events/create')} style={styles.btn}>+ Create Event</button>
      </div>

      {events.length === 0 ? (
        <p style={styles.empty}>You haven't created any events yet.</p>
      ) : (
        <div style={styles.grid}>
          {events.map(event => (
            <div key={event.id} style={styles.card}>
              <h3 style={styles.cardTitle}>{event.title}</h3>
              <p style={styles.cardText}>📅 {event.date}</p>
              <p style={styles.cardText}>📍 {event.location}</p>
              <p style={styles.cardText}>🎟️ Capacity: {event.capacity}</p>
              <div style={styles.actions}>
                <button onClick={() => viewRegistrations(event)} style={styles.viewBtn}>Registrations</button>
                <button onClick={() => handleDelete(event.id)} style={styles.deleteBtn}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {selectedEvent && (
        <div style={styles.regSection}>
          <h3 style={styles.regTitle}>Registrations for: {selectedEvent.title}</h3>
          {registrations.length === 0 ? (
            <p style={styles.empty}>No registrations yet.</p>
          ) : (
            <table style={styles.table}>
              <thead>
                <tr>
                  <th style={styles.th}>Username</th>
                  <th style={styles.th}>Email</th>
                  <th style={styles.th}>Ticket Code</th>
                  <th style={styles.th}>Status</th>
                </tr>
              </thead>
              <tbody>
                {registrations.map(t => (
                  <tr key={t.id}>
                    <td style={styles.td}>{t.username}</td>
                    <td style={styles.td}>{t.email}</td>
                    <td style={styles.td}>{t.ticket_code}</td>
                    <td style={styles.td}>{t.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
    </div>
  )
}

const styles = {
  container: { padding: '2rem' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' },
  title: { fontSize: '1.8rem', color: '#1a1a2e' },
  btn: { background: '#e94560', color: '#fff', border: 'none', padding: '0.75rem 1.5rem', borderRadius: '4px', cursor: 'pointer' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem', marginBottom: '2rem' },
  card: { background: '#fff', border: '1px solid #eee', borderRadius: '8px', padding: '1.5rem', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' },
  cardTitle: { fontSize: '1.2rem', color: '#1a1a2e', marginBottom: '0.5rem' },
  cardText: { color: '#666', fontSize: '0.9rem', marginBottom: '0.3rem' },
  actions: { display: 'flex', gap: '0.5rem', marginTop: '1rem' },
  viewBtn: { background: '#1a1a2e', color: '#fff', border: 'none', padding: '0.5rem 1rem', borderRadius: '4px', cursor: 'pointer', fontSize: '0.85rem' },
  deleteBtn: { background: '#e94560', color: '#fff', border: 'none', padding: '0.5rem 1rem', borderRadius: '4px', cursor: 'pointer', fontSize: '0.85rem' },
  regSection: { marginTop: '2rem', background: '#fff', border: '1px solid #eee', borderRadius: '8px', padding: '1.5rem' },
  regTitle: { fontSize: '1.2rem', color: '#1a1a2e', marginBottom: '1rem' },
  empty: { color: '#666', fontSize: '0.95rem' },
  table: { width: '100%', borderCollapse: 'collapse' },
  th: { background: '#1a1a2e', color: '#fff', padding: '0.75rem', textAlign: 'left', fontSize: '0.85rem' },
  td: { padding: '0.75rem', borderBottom: '1px solid #eee', fontSize: '0.85rem' }
}

export default Dashboard

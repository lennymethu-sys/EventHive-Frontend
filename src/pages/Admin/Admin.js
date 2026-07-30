import { useState, useEffect } from 'react'
import api from '../../utils/api'

function Admin() {
  const [events, setEvents] = useState([])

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
      <h2 style={styles.title}>Admin Panel</h2>
      <h3 style={styles.subtitle}>All Events</h3>
      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.th}>ID</th>
            <th style={styles.th}>Title</th>
            <th style={styles.th}>Date</th>
            <th style={styles.th}>Location</th>
            <th style={styles.th}>Action</th>
          </tr>
        </thead>
        <tbody>
          {events.map(event => (
            <tr key={event.id}>
              <td style={styles.td}>{event.id}</td>
              <td style={styles.td}>{event.title}</td>
              <td style={styles.td}>{event.date}</td>
              <td style={styles.td}>{event.location}</td>
              <td style={styles.td}>
                <button onClick={() => handleDelete(event.id)} style={styles.btn}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

const styles = {
  container: { padding: '2rem' },
  title: { fontSize: '1.8rem', color: '#1a1a2e', marginBottom: '0.5rem' },
  subtitle: { fontSize: '1.2rem', color: '#666', marginBottom: '1.5rem' },
  table: { width: '100%', borderCollapse: 'collapse' },
  th: { background: '#1a1a2e', color: '#fff', padding: '0.75rem', textAlign: 'left' },
  td: { padding: '0.75rem', borderBottom: '1px solid #eee' },
  btn: { background: '#e94560', color: '#fff', border: 'none', padding: '0.4rem 0.8rem', borderRadius: '4px', cursor: 'pointer' }
}

export default Admin

import { useState, useEffect } from 'react'
import api from '../../utils/api'

function Admin() {
  const [events, setEvents] = useState([])
  const [users, setUsers] = useState([])
  const [tab, setTab] = useState('events')

  useEffect(() => {
    api.get('/events').then(res => setEvents(res.data)).catch(err => console.log(err))
    api.get('/admin/users').then(res => setUsers(res.data)).catch(err => console.log(err))
  }, [])

  async function handleDeleteEvent(id) {
    try {
      await api.delete(`/events/${id}`)
      setEvents(events.filter(e => e.id !== id))
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to delete event')
    }
  }

  async function handleDeleteUser(id) {
    try {
      await api.delete(`/admin/users/${id}`)
      setUsers(users.filter(u => u.id !== id))
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to delete user')
    }
  }

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Admin Panel</h2>
      <div style={styles.tabs}>
        <button onClick={() => setTab('events')} style={tab === 'events' ? styles.activeTab : styles.tab}>
          Events ({events.length})
        </button>
        <button onClick={() => setTab('users')} style={tab === 'users' ? styles.activeTab : styles.tab}>
          Users ({users.length})
        </button>
      </div>

      {tab === 'events' && (
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>ID</th>
              <th style={styles.th}>Title</th>
              <th style={styles.th}>Organizer</th>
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
                <td style={styles.td}>{event.organizer_name}</td>
                <td style={styles.td}>{event.date}</td>
                <td style={styles.td}>{event.location}</td>
                <td style={styles.td}>
                  <button onClick={() => handleDeleteEvent(event.id)} style={styles.btn}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {tab === 'users' && (
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>ID</th>
              <th style={styles.th}>Username</th>
              <th style={styles.th}>Email</th>
              <th style={styles.th}>Role</th>
              <th style={styles.th}>Action</th>
            </tr>
          </thead>
          <tbody>
            {users.map(user => (
              <tr key={user.id}>
                <td style={styles.td}>{user.id}</td>
                <td style={styles.td}>{user.username}</td>
                <td style={styles.td}>{user.email}</td>
                <td style={styles.td}>{user.role}</td>
                <td style={styles.td}>
                  <button onClick={() => handleDeleteUser(user.id)} style={styles.btn}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}

const styles = {
  container: { padding: '2rem' },
  title: { fontSize: '1.8rem', color: '#1a1a2e', marginBottom: '1rem' },
  tabs: { display: 'flex', gap: '1rem', marginBottom: '1.5rem' },
  tab: { padding: '0.5rem 1.5rem', border: '1px solid #ddd', borderRadius: '4px', background: '#fff', cursor: 'pointer', fontSize: '0.9rem' },
  activeTab: { padding: '0.5rem 1.5rem', border: '1px solid #1a1a2e', borderRadius: '4px', background: '#1a1a2e', color: '#fff', cursor: 'pointer', fontSize: '0.9rem' },
  table: { width: '100%', borderCollapse: 'collapse' },
  th: { background: '#1a1a2e', color: '#fff', padding: '0.75rem', textAlign: 'left', fontSize: '0.9rem' },
  td: { padding: '0.75rem', borderBottom: '1px solid #eee', fontSize: '0.9rem' },
  btn: { background: '#e94560', color: '#fff', border: 'none', padding: '0.4rem 0.8rem', borderRadius: '4px', cursor: 'pointer' }
}

export default Admin

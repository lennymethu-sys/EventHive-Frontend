import { useState, useEffect } from 'react'
import api from '../../utils/api'

function MyTickets() {
  const [tickets, setTickets] = useState([])

  useEffect(() => {
    api.get('/tickets').then(res => setTickets(res.data)).catch(err => console.log(err))
  }, [])

  async function handleCancel(id) {
    try {
      await api.delete(`/tickets/${id}`)
      setTickets(tickets.filter(t => t.id !== id))
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to cancel ticket')
    }
  }

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>My Tickets</h2>
      {tickets.length === 0 ? (
        <p style={styles.empty}>No tickets yet. Browse events and register!</p>
      ) : (
        <div style={styles.grid}>
          {tickets.map(ticket => (
            <div key={ticket.id} style={styles.card}>
              <div style={styles.badge}>{ticket.ticket_code}</div>
              <h3 style={styles.cardTitle}>{ticket.event_title}</h3>
              <p style={styles.cardText}>📅 {ticket.event_date}</p>
              <p style={styles.cardText}>📍 {ticket.event_location}</p>
              <p style={styles.cardText}>Status: <span style={styles.status}>{ticket.status}</span></p>
              <button onClick={() => handleCancel(ticket.id)} style={styles.btn}>Cancel Ticket</button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

const styles = {
  container: { padding: '2rem' },
  title: { fontSize: '1.8rem', color: '#1a1a2e', marginBottom: '1.5rem' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem' },
  card: { background: '#fff', border: '1px solid #eee', borderRadius: '8px', padding: '1.5rem', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' },
  badge: { background: '#1a1a2e', color: '#fff', display: 'inline-block', padding: '0.25rem 0.75rem', borderRadius: '20px', fontSize: '0.8rem', marginBottom: '0.75rem', fontFamily: 'monospace' },
  cardTitle: { fontSize: '1.1rem', color: '#1a1a2e', marginBottom: '0.5rem' },
  cardText: { color: '#666', fontSize: '0.9rem', marginBottom: '0.3rem' },
  status: { color: '#2f855a', fontWeight: '500' },
  empty: { color: '#666' },
  btn: { marginTop: '1rem', background: '#e94560', color: '#fff', border: 'none', padding: '0.5rem 1rem', borderRadius: '4px', cursor: 'pointer' }
}

export default MyTickets

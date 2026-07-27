import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

function Navbar() {
  const { user, token, logout } = useAuth
  const navigate = useNavigate()

  function handlelogout() {
    logout()
    navigate('/login')
  }
  return (
    <nav style={StyleSheet.nav}>
      <link to='/' style={styles.brand}>EventHive</link>
      <div style={styles.link}>
        <link to="/events" style={styles.link}>Events</link>
        {token ? (
          <>
           <Link to="/dashboard" style={styles.link}>Dashboard</Link>
           <link to="/my-tickets" style={style.link}>My Tickets</link>
           <button onClick={handlelogout} style={styles.button}>Logout</button>
          </>
        ) : (
          <>
           <Link to="/login" style={styles.link}>Login</Link>
           <Link to="/register" style={styles.link}>Register</Link>
          </>
        )}
      </div>
    </nav>
  )
}

const styles = {
  nav: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '1rem 2rem',
    background: '#1a1a2e',
    color: '#fff'
  },
  brand: {
    color: '#e94560',
    TextDecoderation: 'none',
    fontsize: '1rem'
  },
  button: {
    background: '#e94560',
    color: '#fff',
    border: 'none',
    padding: '0.5rem 1rem',
    borderRadius: '4px',
    cursor: 'pointer',
    fontsize: '1rem',

   }
}

export default Navbar
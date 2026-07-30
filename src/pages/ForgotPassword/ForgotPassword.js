import { useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../../utils/api'

function ForgotPassword() {
  const [email, setEmail] = useState('')
  const [token, setToken] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    try {
      const response = await api.post('/forgot-password', { email })
      setToken(response.data.reset_token)
      setMessage('Reset token generated. Copy the token below and use it to reset your password.')
      setError('')
    } catch (err) {
      setError('Email not found. Please try again.')
      setMessage('')
    }
  }

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Forgot Password</h2>
        <p style={styles.subtitle}>Enter your email to get a reset token</p>
        {message && (
          <div style={styles.success}>
            <p>{message}</p>
            {token && (
              <div style={styles.tokenBox}>
                <p style={styles.tokenLabel}>Your reset token:</p>
                <p style={styles.token}>{token}</p>
              </div>
            )}
            <Link to="/reset-password" style={styles.resetLink}>Go to Reset Password</Link>
          </div>
        )}
        {error && <p style={styles.error}>{error}</p>}
        {!token && (
          <form onSubmit={handleSubmit} style={styles.form}>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              style={styles.input}
              required
            />
            <button type="submit" style={styles.button}>Get Reset Token</button>
          </form>
        )}
        <p style={styles.footer}><Link to="/login">Back to Login</Link></p>
      </div>
    </div>
  )
}

const styles = {
  container: { display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '90vh', background: '#f5f5f5' },
  card: { background: '#fff', padding: '2rem', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)', width: '100%', maxWidth: '400px' },
  title: { margin: '0 0 0.5rem', color: '#1a1a2e' },
  subtitle: { color: '#666', margin: '0 0 1.5rem' },
  form: { display: 'flex', flexDirection: 'column', gap: '1rem' },
  input: { padding: '0.75rem', borderRadius: '4px', border: '1px solid #ddd', fontSize: '1rem' },
  button: { padding: '0.75rem', background: '#e94560', color: '#fff', border: 'none', borderRadius: '4px', fontSize: '1rem', cursor: 'pointer' },
  error: { color: '#e94560', marginBottom: '1rem' },
  success: { background: '#f0fff4', border: '1px solid #68d391', borderRadius: '4px', padding: '1rem', marginBottom: '1rem' },
  tokenBox: { background: '#eee', padding: '0.75rem', borderRadius: '4px', marginTop: '0.5rem' },
  tokenLabel: { fontSize: '0.85rem', color: '#666', margin: '0 0 0.25rem' },
  token: { fontFamily: 'monospace', fontSize: '0.9rem', wordBreak: 'break-all', margin: 0 },
  resetLink: { display: 'inline-block', marginTop: '0.75rem', color: '#e94560', fontWeight: 'bold' },
  footer: { textAlign: 'center', marginTop: '1rem', color: '#666' }
}

export default ForgotPassword

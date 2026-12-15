import { FormEvent, useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { ErrorBox } from '../components/Feedback';
import { useAuth } from '../context/AuthContext';
import { errorMessage } from '../utils/error';

export default function Login() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  if (user) return <Navigate to="/dashboard" replace />;

  async function submit(e: FormEvent) {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      await login(email, password);
      navigate('/dashboard');
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="auth-page">
      <form className="card auth-card" onSubmit={submit}>
        <h1>Welcome back</h1>
        <p className="muted">Log in to swap skills with people near you.</p>
        <ErrorBox message={error} />
        <label>Email</label>
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <label>Password</label>
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        <button className="btn" disabled={busy}>{busy ? 'Logging in...' : 'Log in'}</button>

        <div className="demo-box">
          <strong>Demo accounts</strong> (password <code>Demo@123</code>)
          <div className="row">
            {['alice@demo.com', 'bob@demo.com', 'carol@demo.com'].map((d) => (
              <button
                type="button"
                key={d}
                className="btn btn-small btn-outline"
                onClick={() => {
                  setEmail(d);
                  setPassword('Demo@123');
                }}
              >
                {d.split('@')[0]}
              </button>
            ))}
          </div>
        </div>

        <p className="muted center">
          New here? <Link to="/register">Create an account</Link>
        </p>
      </form>
    </div>
  );
}

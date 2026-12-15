import { FormEvent, useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { ErrorBox } from '../components/Feedback';
import { useAuth } from '../context/AuthContext';
import { errorMessage } from '../utils/error';

export default function Register() {
  const { user, register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', location: '', bio: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  if (user) return <Navigate to="/dashboard" replace />;

  const set = (key: keyof typeof form) => (e: { target: { value: string } }) =>
    setForm({ ...form, [key]: e.target.value });

  async function submit(e: FormEvent) {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      await register({
        name: form.name,
        email: form.email,
        password: form.password,
        location: form.location || undefined,
        bio: form.bio || undefined,
      });
      navigate('/my-skills'); // next step: add skills
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="auth-page">
      <form className="card auth-card" onSubmit={submit}>
        <h1>Create your account</h1>
        <ErrorBox message={error} />
        <label>Name</label>
        <input value={form.name} onChange={set('name')} required />
        <label>Email</label>
        <input type="email" value={form.email} onChange={set('email')} required />
        <label>Password (min 6 characters)</label>
        <input type="password" value={form.password} onChange={set('password')} minLength={6} required />
        <label>Location (optional)</label>
        <input value={form.location} onChange={set('location')} />
        <label>About you (optional)</label>
        <textarea rows={3} value={form.bio} onChange={set('bio')} maxLength={500} />
        <button className="btn" disabled={busy}>{busy ? 'Creating...' : 'Sign up'}</button>
        <p className="muted center">
          Already have an account? <Link to="/login">Log in</Link>
        </p>
      </form>
    </div>
  );
}

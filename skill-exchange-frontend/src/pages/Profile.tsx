import { FormEvent, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { userApi } from '../api';
import { Empty, ErrorBox } from '../components/Feedback';
import Stars from '../components/Stars';
import { useAuth } from '../context/AuthContext';
import { useFetch } from '../hooks/useFetch';
import { errorMessage, formatDate, formatRating } from '../utils/error';

export default function Profile() {
  const { user, refreshUser } = useAuth();
  const [name, setName] = useState('');
  const [bio, setBio] = useState('');
  const [location, setLocation] = useState('');
  const [error, setError] = useState('');
  const [saved, setSaved] = useState(false);
  const reviews = useFetch(() => userApi.reviews(user!.id), [user?.id]);

  useEffect(() => {
    if (user) {
      setName(user.name);
      setBio(user.bio ?? '');
      setLocation(user.location ?? '');
    }
  }, [user]);

  async function save(e: FormEvent) {
    e.preventDefault();
    setError('');
    setSaved(false);
    try {
      await userApi.updateMe({ name, bio, location });
      await refreshUser();
      setSaved(true);
    } catch (err) {
      setError(errorMessage(err));
    }
  }

  if (!user) return null;

  return (
    <div>
      <h1>My profile</h1>
      <p className="muted">
        {user.email} · <Stars value={user.averageRating} /> {formatRating(user.averageRating, user.ratingCount)} ·{' '}
        <Link to={`/users/${user.id}`}>See how others view my profile</Link>
      </p>

      <form className="card form-grid" onSubmit={save}>
        <ErrorBox message={error} />
        {saved && <div className="alert alert-success">Profile saved.</div>}
        <label>Name</label>
        <input value={name} onChange={(e) => setName(e.target.value)} required maxLength={100} />
        <label>Location</label>
        <input value={location} onChange={(e) => setLocation(e.target.value)} maxLength={100} />
        <label>About me</label>
        <textarea rows={4} value={bio} onChange={(e) => setBio(e.target.value)} maxLength={500} />
        <button className="btn">Save changes</button>
      </form>

      <h2>Reviews about me</h2>
      {reviews.data && reviews.data.length === 0 && <Empty text="No reviews yet." />}
      <div className="list">
        {reviews.data?.map((r) => (
          <div className="card" key={r.id}>
            <Stars value={r.rating} /> <strong>{r.reviewerName}</strong>
            {r.comment && <p>{r.comment}</p>}
            <div className="muted">{formatDate(r.createdAt)}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

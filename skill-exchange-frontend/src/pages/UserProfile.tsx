import { FormEvent, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { exchangeApi, userApi, userSkillApi } from '../api';
import type { UserProfile as Profile } from '../api/types';
import { Empty, ErrorBox, Loading } from '../components/Feedback';
import Stars from '../components/Stars';
import { useAuth } from '../context/AuthContext';
import { useFetch } from '../hooks/useFetch';
import { errorMessage, formatDate, formatRating } from '../utils/error';

function RequestForm({ profile }: { profile: Profile }) {
  const navigate = useNavigate();
  const mySkills = useFetch(() => userSkillApi.mine('OFFERED'), []);
  const [requestedSkillId, setRequested] = useState('');
  const [offeredSkillId, setOffered] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      const created = await exchangeApi.create({
        providerId: profile.id,
        requestedSkillId: Number(requestedSkillId),
        offeredSkillId: Number(offeredSkillId),
        message: message || undefined,
      });
      navigate(`/exchanges/${created.id}`);
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setBusy(false);
    }
  }

  if (profile.offeredSkills.length === 0) {
    return <Empty text={`${profile.name} has not listed any skills to teach yet.`} />;
  }
  if (mySkills.data && mySkills.data.length === 0) {
    return (
      <div className="alert alert-info">
        To request an exchange you need to offer something in return.{' '}
        <Link to="/my-skills">Add a skill you can teach</Link>.
      </div>
    );
  }

  return (
    <form className="card form-grid" onSubmit={submit}>
      <h3>Request a skill exchange</h3>
      <ErrorBox message={error} />
      <label>I want to learn (from {profile.name})</label>
      <select value={requestedSkillId} onChange={(e) => setRequested(e.target.value)} required>
        <option value="">Select...</option>
        {profile.offeredSkills.map((us) => (
          <option key={us.id} value={us.skill.id}>{us.skill.name}</option>
        ))}
      </select>
      <label>In return I will teach</label>
      <select value={offeredSkillId} onChange={(e) => setOffered(e.target.value)} required>
        <option value="">Select...</option>
        {mySkills.data?.map((us) => (
          <option key={us.id} value={us.skill.id}>{us.skill.name}</option>
        ))}
      </select>
      <label>Message (optional)</label>
      <textarea rows={3} value={message} onChange={(e) => setMessage(e.target.value)} maxLength={1000} />
      <button className="btn" disabled={busy}>{busy ? 'Sending...' : 'Send request'}</button>
    </form>
  );
}

export default function UserProfile() {
  const { id } = useParams();
  const userId = Number(id);
  const { user: me } = useAuth();
  const profile = useFetch(() => userApi.profile(userId), [userId]);
  const reviews = useFetch(() => userApi.reviews(userId), [userId]);

  if (profile.loading && !profile.data) return <Loading />;
  if (profile.error) return <ErrorBox message={profile.error} />;
  const p = profile.data;
  if (!p) return null;
  const isMe = me?.id === p.id;

  return (
    <div>
      <div className="card">
        <h1>{p.name}</h1>
        <div className="muted">{p.location ?? 'Location not set'} · Joined {formatDate(p.createdAt).split(',')[0]}</div>
        <div>
          <Stars value={p.averageRating} /> <span className="muted">{formatRating(p.averageRating, p.ratingCount)}</span>
        </div>
        {p.bio && <p>{p.bio}</p>}
      </div>

      <div className="two-col">
        <section>
          <h2>Teaches</h2>
          {p.offeredSkills.length === 0 && <Empty text="Nothing listed." />}
          {p.offeredSkills.map((us) => (
            <div className="card list-item" key={us.id}>
              <div>
                <strong>{us.skill.name}</strong> <span className="chip">{us.level ?? 'BEGINNER'}</span>
                {us.description && <div className="muted">{us.description}</div>}
              </div>
            </div>
          ))}
        </section>
        <section>
          <h2>Wants to learn</h2>
          {p.wantedSkills.length === 0 && <Empty text="Nothing listed." />}
          {p.wantedSkills.map((us) => (
            <div className="card list-item" key={us.id}>
              <div><strong>{us.skill.name}</strong></div>
            </div>
          ))}
        </section>
      </div>

      {!isMe && <RequestForm profile={p} />}

      <h2>Reviews</h2>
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

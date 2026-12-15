import { FormEvent, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { exchangeApi, userApi } from '../api';
import type { Exchange } from '../api/types';
import { ErrorBox, Loading } from '../components/Feedback';
import StatusBadge from '../components/StatusBadge';
import { useAuth } from '../context/AuthContext';
import { useFetch } from '../hooks/useFetch';
import { errorMessage, formatDate } from '../utils/error';

function ReviewSection({ exchange, meId }: { exchange: Exchange; meId: number }) {
  const otherId = exchange.requester.id === meId ? exchange.provider.id : exchange.requester.id;
  const reviews = useFetch(() => userApi.reviews(otherId), [otherId]);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [error, setError] = useState('');

  const already = reviews.data?.some((r) => r.exchangeId === exchange.id && r.reviewerId === meId);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setError('');
    try {
      await exchangeApi.review(exchange.id, rating, comment || undefined);
      reviews.reload();
    } catch (err) {
      setError(errorMessage(err));
    }
  }

  if (reviews.loading && !reviews.data) return null;
  if (already) return <div className="alert alert-info">You have reviewed this exchange. Thank you!</div>;

  return (
    <form className="card form-grid" onSubmit={submit}>
      <h3>Leave a review</h3>
      <ErrorBox message={error} />
      <label>Rating</label>
      <select value={rating} onChange={(e) => setRating(Number(e.target.value))}>
        {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{'★'.repeat(n)} ({n})</option>)}
      </select>
      <label>Comment (optional)</label>
      <textarea rows={3} value={comment} onChange={(e) => setComment(e.target.value)} maxLength={1000} />
      <button className="btn">Submit review</button>
    </form>
  );
}

export default function ExchangeDetail() {
  const { id } = useParams();
  const exId = Number(id);
  const { user } = useAuth();
  const ex = useFetch(() => exchangeApi.get(exId), [exId]);
  const msgs = useFetch(() => exchangeApi.messages(exId), [exId]);
  const [text, setText] = useState('');
  const [actionError, setActionError] = useState('');

  // Simple polling so new chat messages show up without a refresh
  useEffect(() => {
    const t = setInterval(() => msgs.reload(), 5000);
    return () => clearInterval(t);
  }, []);

  async function act(fn: () => Promise<unknown>) {
    setActionError('');
    try {
      await fn();
      ex.reload();
    } catch (err) {
      setActionError(errorMessage(err));
    }
  }

  async function send(e: FormEvent) {
    e.preventDefault();
    if (!text.trim()) return;
    try {
      await exchangeApi.sendMessage(exId, text.trim());
      setText('');
      msgs.reload();
    } catch (err) {
      setActionError(errorMessage(err));
    }
  }

  if (ex.loading && !ex.data) return <Loading />;
  if (ex.error) return <ErrorBox message={ex.error} />;
  const e = ex.data;
  if (!e || !user) return null;

  const isProvider = e.provider.id === user.id;
  const isRequester = e.requester.id === user.id;
  const other = isProvider ? e.requester : e.provider;
  const chatClosed = e.status === 'REJECTED' || e.status === 'CANCELLED';

  return (
    <div>
      <Link to="/exchanges" className="muted">← Back to exchanges</Link>
      <div className="card">
        <div className="row-between">
          <h1>Exchange #{e.id}</h1>
          <StatusBadge status={e.status} />
        </div>
        <p>
          <Link to={`/users/${e.requester.id}`}>{e.requester.name}</Link> wants to learn{' '}
          <strong>{e.requestedSkill.name}</strong> from{' '}
          <Link to={`/users/${e.provider.id}`}>{e.provider.name}</Link> and will teach{' '}
          <strong>{e.offeredSkill.name}</strong> in return.
        </p>
        {e.message && <p className="quote">“{e.message}”</p>}
        <div className="muted">Created {formatDate(e.createdAt)}</div>

        <ErrorBox message={actionError} />
        <div className="row">
          {isProvider && e.status === 'PENDING' && (
            <>
              <button className="btn" onClick={() => act(() => exchangeApi.accept(e.id))}>Accept</button>
              <button className="btn btn-danger" onClick={() => act(() => exchangeApi.reject(e.id))}>Reject</button>
            </>
          )}
          {isRequester && (e.status === 'PENDING' || e.status === 'ACCEPTED') && (
            <button className="btn btn-outline" onClick={() => act(() => exchangeApi.cancel(e.id))}>Cancel request</button>
          )}
          {e.status === 'ACCEPTED' && (
            <button className="btn" onClick={() => act(() => exchangeApi.complete(e.id))}>Mark as completed</button>
          )}
        </div>
      </div>

      {e.status === 'COMPLETED' && <ReviewSection exchange={e} meId={user.id} />}

      <h2>Chat with {other.name}</h2>
      <div className="card chat">
        {msgs.data && msgs.data.length === 0 && <p className="muted">No messages yet. Say hello!</p>}
        {msgs.data?.map((m) => (
          <div key={m.id} className={`bubble ${m.senderId === user.id ? 'mine' : 'theirs'}`}>
            <div className="bubble-name">{m.senderName}</div>
            {m.content}
            <div className="bubble-time">{formatDate(m.sentAt)}</div>
          </div>
        ))}
      </div>
      {chatClosed ? (
        <p className="muted">Chat is closed for a {e.status.toLowerCase()} exchange.</p>
      ) : (
        <form className="search-bar" onSubmit={send}>
          <input placeholder="Type a message..." value={text} onChange={(ev) => setText(ev.target.value)} maxLength={2000} />
          <button className="btn">Send</button>
        </form>
      )}
    </div>
  );
}

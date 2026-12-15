import { useState } from 'react';
import { Link } from 'react-router-dom';
import { exchangeApi } from '../api';
import type { ExchangeStatus } from '../api/types';
import { Empty, ErrorBox, Loading } from '../components/Feedback';
import StatusBadge from '../components/StatusBadge';
import { useAuth } from '../context/AuthContext';
import { useFetch } from '../hooks/useFetch';
import { formatDate } from '../utils/error';

const STATUSES: ExchangeStatus[] = ['PENDING', 'ACCEPTED', 'COMPLETED', 'REJECTED', 'CANCELLED'];

export default function Exchanges() {
  const { user } = useAuth();
  const [box, setBox] = useState<'all' | 'sent' | 'received'>('all');
  const [status, setStatus] = useState<ExchangeStatus | ''>('');
  const { data, loading, error } = useFetch(() => exchangeApi.list(box, status || undefined), [box, status]);

  return (
    <div>
      <h1>Exchanges</h1>
      <div className="row">
        {(['all', 'sent', 'received'] as const).map((b) => (
          <button key={b} className={`btn btn-small ${box === b ? '' : 'btn-outline'}`} onClick={() => setBox(b)}>
            {b === 'all' ? 'All' : b === 'sent' ? 'Sent by me' : 'Received'}
          </button>
        ))}
        <select value={status} onChange={(e) => setStatus(e.target.value as ExchangeStatus | '')} className="inline-select">
          <option value="">Any status</option>
          {STATUSES.map((s) => <option key={s}>{s}</option>)}
        </select>
      </div>

      <ErrorBox message={error} />
      {loading && !data && <Loading />}
      {data && data.length === 0 && <Empty text="No exchanges found." />}

      <div className="list">
        {data?.map((e) => {
          const iAmRequester = e.requester.id === user?.id;
          const other = iAmRequester ? e.provider : e.requester;
          return (
            <Link to={`/exchanges/${e.id}`} className="card list-item" key={e.id}>
              <div>
                <strong>{iAmRequester ? 'You learn' : 'You teach'} {e.requestedSkill.name}</strong>
                {' · '}
                {iAmRequester ? 'you teach' : 'you learn'} {e.offeredSkill.name}
                <div className="muted">with {other.name} · {formatDate(e.createdAt)}</div>
              </div>
              <StatusBadge status={e.status} />
            </Link>
          );
        })}
      </div>
    </div>
  );
}

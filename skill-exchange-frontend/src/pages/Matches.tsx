import { Link } from 'react-router-dom';
import { matchApi } from '../api';
import { Empty, ErrorBox, Loading } from '../components/Feedback';
import Stars from '../components/Stars';
import { useFetch } from '../hooks/useFetch';
import { formatRating } from '../utils/error';

export default function Matches() {
  const { data, loading, error } = useFetch(() => matchApi.list(), []);

  return (
    <div>
      <h1>Your matches</h1>
      <p className="muted">
        People whose skills line up with yours. <strong>Mutual</strong> matches can teach you something you want
        <em> and</em> want something you teach.
      </p>
      <ErrorBox message={error} />
      {loading && !data && <Loading />}
      {data && data.length === 0 && (
        <Empty text="No matches yet. Add skills you offer and want on the My Skills page." />
      )}

      <div className="grid-cards">
        {data?.map((m) => (
          <div className="card" key={m.user.id}>
            <div className="row-between">
              <h3>{m.user.name}</h3>
              {m.mutual && <span className="badge badge-accepted">Mutual</span>}
            </div>
            <div className="muted">{m.user.location ?? 'Location not set'}</div>
            <div>
              <Stars value={m.user.averageRating} /> <span className="muted">{formatRating(m.user.averageRating, m.user.ratingCount)}</span>
            </div>

            {m.canTeachYou.length > 0 && (
              <p>
                <span className="muted">Can teach you:</span>{' '}
                {m.canTeachYou.map((s) => <span className="chip" key={s}>{s}</span>)}
              </p>
            )}
            {m.wantsToLearnFromYou.length > 0 && (
              <p>
                <span className="muted">Wants to learn from you:</span>{' '}
                {m.wantsToLearnFromYou.map((s) => <span className="chip" key={s}>{s}</span>)}
              </p>
            )}
            <Link className="btn btn-small" to={`/users/${m.user.id}`}>View &amp; request exchange</Link>
          </div>
        ))}
      </div>
    </div>
  );
}


import { FormEvent, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Search,
  MapPin,
  ArrowUpRight,
  Sparkles,
  Users,
  GraduationCap,
  X,
} from 'lucide-react';

import { userApi } from '../api';
import type { SkillOffer } from '../api/types';
import { ErrorBox, Loading } from '../components/Feedback';
import Stars from '../components/Stars';
import { errorMessage, formatRating } from '../utils/error';

export default function Browse() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SkillOffer[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function search(q: string) {
    if (!q.trim()) return;

    setLoading(true);
    setError('');

    try {
      const data = await userApi.search(q.trim());
      setResults(data);
    } catch (err) {
      setError(errorMessage(err));
      setResults(null);
    } finally {
      setLoading(false);
    }
  }

  function submit(e: FormEvent) {
    e.preventDefault();
    search(query);
  }

  function clearSearch() {
    setQuery('');
    setResults(null);
    setError('');
  }

  return (
    <div className="browse-page">

      {/* HERO SECTION */}
      <section className="browse-hero">
        <div className="browse-hero-content">

          <div className="browse-eyebrow">
            <Sparkles size={15} />
            <span>LEARN SOMETHING NEW</span>
          </div>

          <h1>
            Find people who can
            <span> teach you something amazing.</span>
          </h1>

          <p className="browse-hero-description">
            Discover talented people, exchange knowledge, and turn your
            curiosity into practical skills.
          </p>

          <form className="browse-search-form" onSubmit={submit}>
            <div className="browse-search-input">
              <Search size={21} />

              <input
                type="text"
                placeholder="What would you like to learn? Try guitar, coding..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />

              {query && (
                <button
                  type="button"
                  className="browse-clear-button"
                  onClick={clearSearch}
                  aria-label="Clear search"
                >
                  <X size={17} />
                </button>
              )}
            </div>

            <button
              type="submit"
              className="browse-search-button"
              disabled={loading || !query.trim()}
            >
              {loading ? 'Searching...' : 'Find teachers'}
              <ArrowUpRight size={18} />
            </button>
          </form>

          <div className="browse-trust-line">
            <Users size={16} />
            <span>Connect. Learn. Share your knowledge.</span>
          </div>

        </div>

        <div className="browse-hero-decoration">
          <div className="browse-decoration-circle circle-one" />
          <div className="browse-decoration-circle circle-two" />

          <div className="browse-floating-card">
            <div className="browse-floating-icon">
              <GraduationCap size={25} />
            </div>

            <div>
              <strong>Knowledge has no limits</strong>
              <span>Learn from your community</span>
            </div>
          </div>
        </div>
      </section>

      {/* SEARCH RESULTS */}
      <section className="browse-results-section">

        <div className="browse-results-heading">
          <div>
            <span className="browse-section-label">
              YOUR NEXT CONNECTION
            </span>

            <h2>
              {results
                ? `Teachers for "${query}"`
                : 'Discover your next teacher'}
            </h2>

            <p>
              {results
                ? `${results.length} teacher${results.length === 1 ? '' : 's'} found`
                : 'Search for a skill to find the right person to learn from.'}
            </p>
          </div>

          {results && (
            <div className="browse-result-count">
              <Users size={17} />
              {results.length} found
            </div>
          )}
        </div>

        {/* ERROR MESSAGE */}
        <ErrorBox message={error} />

        {/* LOADING */}
        {loading && (
          <Loading text="Finding teachers for you..." />
        )}

        {/* NO RESULTS */}
        {results && results.length === 0 && !loading && (
          <div className="browse-empty-state">

            <div className="browse-empty-icon">
              <Search size={30} />
            </div>

            <h3>No teachers found yet</h3>

            <p>
              We couldn't find anyone teaching this skill.
              Try searching for another skill.
            </p>

            <button
              type="button"
              className="browse-secondary-button"
              onClick={clearSearch}
            >
              Search another skill
            </button>

          </div>
        )}

        {/* TEACHER CARDS */}
        {results && results.length > 0 && !loading && (
          <div className="browse-teacher-grid">

            {results.map((r, i) => (
              <Link
                to={`/users/${r.user.id}`}
                className="browse-teacher-card"
                key={`${r.user.id}-${r.skill.id}-${i}`}
              >

                <div className="browse-card-top">
                  <div className="browse-teacher-avatar">
                    {r.user.name?.charAt(0).toUpperCase() ?? 'U'}
                  </div>

                  <div className="browse-card-arrow">
                    <ArrowUpRight size={19} />
                  </div>
                </div>

                <div className="browse-teacher-info">
                  <h3>{r.user.name}</h3>

                  <div className="browse-location">
                    <MapPin size={14} />
                    <span>
                      {r.user.location ?? 'Location not set'}
                    </span>
                  </div>
                </div>

                <div className="browse-rating">
                  <Stars value={r.user.averageRating} />

                  <span>
                    {formatRating(
                      r.user.averageRating,
                      r.user.ratingCount
                    )}
                  </span>
                </div>

                <div className="browse-teaching-skill">
                  <span className="browse-skill-label">
                    TEACHES
                  </span>

                  <div className="browse-skill-name">
                    <strong>{r.skill.name}</strong>

                    <span className="browse-level">
                      {r.level ?? 'BEGINNER'}
                    </span>
                  </div>
                </div>

                {r.description && (
                  <p className="browse-teacher-description">
                    {r.description}
                  </p>
                )}

                <div className="browse-view-profile">
                  View profile
                  <ArrowUpRight size={16} />
                </div>

              </Link>
            ))}

          </div>
        )}

        {/* INITIAL PLACEHOLDER */}
        {results === null && !loading && !error && (
          <div className="browse-discovery-placeholder">

            <div className="browse-placeholder-icon">
              <GraduationCap size={30} />
            </div>

            <div>
              <strong>Your learning journey starts here</strong>

              <p>
                Enter a skill above to discover teachers
                who can help you learn something new.
              </p>
            </div>

          </div>
        )}

      </section>
    </div>
  );
}

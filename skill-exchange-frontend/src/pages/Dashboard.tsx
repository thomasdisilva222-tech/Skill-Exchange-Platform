
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  GraduationCap,
  Clock,
  Send,
  Handshake,
  CheckCircle2,
  Star,
  Search,
  Plus,
  Sparkles,
  TrendingUp,
  Users,
} from 'lucide-react';

import { dashboardApi, exchangeApi } from '../api';
import { Empty, ErrorBox, Loading } from '../components/Feedback';
import StatusBadge from '../components/StatusBadge';
import { useAuth } from '../context/AuthContext';
import { useFetch } from '../hooks/useFetch';
import { formatRating } from '../utils/error';

export default function Dashboard() {
  const { user } = useAuth();

  const stats = useFetch(() => dashboardApi.get(), []);
  const recent = useFetch(() => exchangeApi.list('all'), []);

  const s = stats.data;

  const cards = s
    ? [
        {
          label: 'Skills I teach',
          value: s.offeredSkills,
          icon: BookOpen,
          color: 'brown',
          to: '/my-skills',
          description: 'Your expertise',
        },
        {
          label: 'Skills I want',
          value: s.wantedSkills,
          icon: GraduationCap,
          color: 'green',
          to: '/my-skills',
          description: 'Your learning goals',
        },
        {
          label: 'Requests received',
          value: s.pendingReceived,
          icon: Clock,
          color: 'orange',
          to: '/exchanges',
          description: 'Waiting for response',
        },
        {
          label: 'Requests sent',
          value: s.pendingSent,
          icon: Send,
          color: 'blue',
          to: '/exchanges',
          description: 'Your sent requests',
        },
        {
          label: 'Active exchanges',
          value: s.activeExchanges,
          icon: Handshake,
          color: 'green',
          to: '/exchanges',
          description: 'Currently learning',
        },
        {
          label: 'Completed',
          value: s.completedExchanges,
          icon: CheckCircle2,
          color: 'brown',
          to: '/exchanges',
          description: 'Successfully completed',
        },
      ]
    : [];

  return (
    <div className="dashboard-page">
      {/* Welcome section */}
      <section className="dashboard-welcome">
        <div>
          <span className="dashboard-eyebrow">
            <Sparkles size={15} /> YOUR LEARNING SPACE
          </span>

          <h1>
            Welcome back, {user?.name || 'Learner'}!
          </h1>

          <p>
            Every skill you share creates an opportunity to learn something new.
            Keep growing with Skillora.
          </p>

          <div className="dashboard-welcome-actions">
            <Link to="/browse" className="dashboard-primary-btn">
              Explore skills <ArrowRight size={17} />
            </Link>

            <Link to="/my-skills" className="dashboard-secondary-btn">
              <Plus size={17} /> Manage my skills
            </Link>
          </div>
        </div>

        <div className="welcome-decoration">
          <div className="welcome-decoration-icon">
            <GraduationCap size={48} />
          </div>
          <span className="decoration-star star-one">✦</span>
          <span className="decoration-star star-two">✧</span>
          <span className="decoration-circle"></span>
        </div>
      </section>

      {/* Rating section */}
      <section className="dashboard-rating">
        <div className="rating-icon">
          <Star size={23} fill="currentColor" />
        </div>

        <div>
          <span>Your community rating</span>
          <strong>
            {s ? formatRating(s.averageRating, s.ratingCount) : '...'}
          </strong>
        </div>

        <div className="rating-message">
          <TrendingUp size={17} />
          <span>Keep sharing knowledge and building connections.</span>
        </div>
      </section>

      {/* Stats section */}
      <div className="dashboard-section-heading">
        <div>
          <span className="dashboard-section-label">YOUR PROGRESS</span>
          <h2>Learning overview</h2>
          <p>Track your skills and exchange activity.</p>
        </div>
      </div>

      <ErrorBox message={stats.error} />
      {stats.loading && !s && <Loading />}

      <div className="dashboard-stat-grid">
        {cards.map((card) => {
          const Icon = card.icon;

          return (
            <Link
              to={card.to}
              key={card.label}
              className="dashboard-stat-card"
            >
              <div className={`dashboard-stat-icon ${card.color}`}>
                <Icon size={22} />
              </div>

              <div className="dashboard-stat-number">
                {card.value}
              </div>

              <h3>{card.label}</h3>
              <p>{card.description}</p>

              <div className="dashboard-stat-link">
                View details <ArrowRight size={15} />
              </div>
            </Link>
          );
        })}
      </div>

      {/* Add skills reminder */}
      {s && s.offeredSkills === 0 && (
        <div className="dashboard-reminder">
          <div className="reminder-icon">
            <BookOpen size={25} />
          </div>

          <div className="reminder-content">
            <h3>Start your skill-sharing journey!</h3>
            <p>
              You haven't added any teaching skills yet. Add your expertise
              to help others discover you and find exchange partners.
            </p>
          </div>

          <Link to="/my-skills" className="reminder-button">
            Add skills <ArrowRight size={16} />
          </Link>
        </div>
      )}

      {/* Quick actions */}
      <section className="dashboard-quick-actions">
        <div>
          <span className="dashboard-section-label">GET STARTED</span>
          <h2>What would you like to do?</h2>
        </div>

        <div className="quick-action-grid">
          <Link to="/browse" className="quick-action-card">
            <div className="quick-action-icon">
              <Search size={22} />
            </div>
            <div>
              <strong>Find a teacher</strong>
              <p>Discover people with the skills you want.</p>
            </div>
            <ArrowRight size={18} />
          </Link>

          <Link to="/matches" className="quick-action-card">
            <div className="quick-action-icon">
              <Users size={22} />
            </div>
            <div>
              <strong>Explore matches</strong>
              <p>Find people who can exchange skills with you.</p>
            </div>
            <ArrowRight size={18} />
          </Link>

          <Link to="/my-skills" className="quick-action-card">
            <div className="quick-action-icon">
              <Plus size={22} />
            </div>
            <div>
              <strong>Add your skills</strong>
              <p>Share what you know with the community.</p>
            </div>
            <ArrowRight size={18} />
          </Link>
        </div>

      {/* Project Presentation */}
      <section className="dashboard-presentation">
        <div className="dashboard-recent-heading">
          <div>
            <span className="dashboard-section-label">
              OUR PROJECT
            </span>
            <h2>Skill Exchange Presentation</h2>
            <p>
              Explore our project presentation and learn how
              Skillora connects people through skill sharing.
            </p>
          </div>

          <a
            href="/Skill-Exchange-Presentation.pptx"
            download
            className="dashboard-primary-btn"
          >
            Download PPT
          </a>
        </div>

        <div className="presentation-viewer">
          <iframe
            src="/Skill-Exchange-Presentation.pdf"
            title="Skill Exchange Project Presentation"
            width="100%"
            height="650"
            style={{ border: 'none' }}
          />
        </div>

        <div className="presentation-footer">
          <span>
            Skillora - Skill Exchange Platform
          </span>

          <a
            href="/Skill-Exchange-Presentation.pdf"
            target="_blank"
            rel="noopener noreferrer"
          >
            Open PDF in full screen
          </a>
        </div>
      </section>

      </section>

      {/* Recent exchanges */}
      <section className="dashboard-recent">
        <div className="dashboard-recent-heading">
          <div>
            <span className="dashboard-section-label">YOUR ACTIVITY</span>
            <h2>Recent exchanges</h2>
            <p>Keep an eye on your latest skill exchanges.</p>
          </div>

          <Link to="/exchanges" className="view-all-link">
            View all <ArrowRight size={16} />
          </Link>
        </div>

        <ErrorBox message={recent.error} />
        {recent.loading && !recent.data && <Loading />}

        {recent.data && recent.data.length === 0 && (
          <Empty text="No exchanges yet. Explore your matches to start your first exchange!" />
        )}

        <div className="dashboard-exchange-list">
          {recent.data?.slice(0, 5).map((e) => (
            <Link
              to={`/exchanges/${e.id}`}
              className="dashboard-exchange-item"
              key={e.id}
            >
              <div className="exchange-item-icon">
                <Handshake size={21} />
              </div>

              <div className="exchange-item-info">
                <strong>
                  {e.requestedSkill.name} <span>for</span>{' '}
                  {e.offeredSkill.name}
                </strong>

                <p>
                  {e.requester.name} <ArrowRight size={13} /> {e.provider.name}
                </p>
              </div>

              <StatusBadge status={e.status} />

              <ArrowRight className="exchange-item-arrow" size={18} />
            </Link>
          ))}
        </div>
      </section>

      {/* Bottom banner */}
      <section className="dashboard-bottom-banner">
        <div>
          <span>LEARN SOMETHING NEW TODAY</span>
          <h2>Your next great skill exchange is waiting.</h2>
          <p>Discover, connect, exchange and grow with Skillora.</p>
        </div>

        <Link to="/matches">
          Find your match <ArrowRight size={17} />
        </Link>
      </section>
    </div>
  );
}

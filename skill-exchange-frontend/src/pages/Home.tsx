
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Users,
  Handshake,
  Search,
  Star,
} from 'lucide-react';

export default function Home() {
  return (
    <div className="home-page">
      <nav className="home-navbar">
        <Link to="/" className="home-brand">
          <BookOpen size={25} />
          <span>Skillora</span>
        </Link>

        <div className="home-nav-links">
          <a href="#how-it-works">How it works</a>
          <a href="#benefits">Why Skillora</a>
        </div>

        <div className="home-nav-actions">
          <Link to="/login" className="home-login">Log in</Link>
          <Link to="/register" className="home-signup">
            Get started <ArrowRight size={16} />
          </Link>
        </div>
      </nav>

      <section className="home-hero">
        <div className="hero-content">
          <span className="hero-tag">
            <Star size={15} /> Share knowledge. Grow together.
          </span>

          <h1>
            Your skills are valuable.
            <span> Share them with the world.</span>
          </h1>

          <p>
            Connect with people, exchange skills, learn something new,
            and grow together — without limits.
          </p>

          <div className="hero-actions">
            <Link to="/register" className="hero-primary">
              Start exchanging <ArrowRight size={18} />
            </Link>
            <Link to="/login" className="hero-secondary">
              Explore your account
            </Link>
          </div>

          <div className="hero-trust">
            <div className="trust-icons">
              <span>J</span><span>M</span><span>A</span><span>S</span>
            </div>
            <p>Learn together. Build together.</p>
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-card main-visual-card">
            <div className="visual-card-top">
              <span className="online-dot"></span>
              Skill exchange in action
            </div>

            <div className="exchange-person">
              <div className="person-avatar avatar-one">D</div>
              <div>
                <strong>David</strong>
                <small>Teaches UI Design</small>
              </div>
              <span className="skill-level">Expert</span>
            </div>

            <div className="exchange-arrow">
              <span></span>
              <Handshake size={27} />
              <span></span>
            </div>

            <div className="exchange-person">
              <div className="person-avatar avatar-two">S</div>
              <div>
                <strong>Sophia</strong>
                <small>Teaches Photography</small>
              </div>
              <span className="skill-level">Expert</span>
            </div>

            <div className="exchange-success">
              <Star size={17} fill="currentColor" />
              A perfect skill match!
            </div>
          </div>

          <div className="floating-card floating-top">
            <Users size={19} />
            <div><strong>Connect</strong><small>Meet new learners</small></div>
          </div>

          <div className="floating-card floating-bottom">
            <Search size={19} />
            <div><strong>Discover skills</strong><small>Find your next skill</small></div>
          </div>
        </div>
      </section>

      <section className="home-features" id="benefits">
        <div className="section-heading">
          <span>WHY SKILLORA</span>
          <h2>Learning is better when it's shared.</h2>
          <p>Turn what you know into an opportunity to learn something new.</p>
        </div>

        <div className="feature-grid">
          <article className="feature-card">
            <div className="feature-icon"><Search /></div>
            <h3>Discover skills</h3>
            <p>Explore different skills and find people who can teach you.</p>
          </article>

          <article className="feature-card">
            <div className="feature-icon"><Handshake /></div>
            <h3>Exchange knowledge</h3>
            <p>Share your expertise and learn from another person's experience.</p>
          </article>

          <article className="feature-card">
            <div className="feature-icon"><Users /></div>
            <h3>Build connections</h3>
            <p>Meet like-minded learners and grow your learning community.</p>
          </article>
        </div>
      </section>

      <section className="home-cta" id="how-it-works">
        <div>
          <span>YOUR NEXT CHAPTER STARTS HERE</span>
          <h2>Know something? Share it. Want to learn? Find it.</h2>
        </div>
        <Link to="/register">
          Join Skillora <ArrowRight size={18} />
        </Link>
      </section>

      <footer className="home-footer">
        <strong>Skillora</strong>
        <span>Learn • Share • Grow</span>
        <span>© 2026 Skillora. All rights reserved.</span>
      </footer>
    </div>
  );
}

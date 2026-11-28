import { useState } from 'react';

export function AboutPage({ totalBlogs, categoryCounts, onExplore, onOpenWrite }) {
  return (
    <section className="page-section" aria-labelledby="about-heading">
      <div className="page-hero">
        <span className="eyebrow">About Mama&apos;s Point</span>
        <h1 id="about-heading" className="hero-title">
          Mama ke Nuske
        </h1>
        <p className="hero-subtitle">
          A cozy knowledge corner for practical software tips, bite-sized tutorials, and fresh tech ideas.
        </p>
      </div>

      <div className="about-grid">
        <div className="info-card">
          <h2>Why We Built This</h2>
          <p>
            Tech reading shouldn&apos;t feel noisy or buried under popups. Mama&apos;s Point brings curated
            guides on React, JavaScript, CSS, DevOps, and AI into one fast, distraction-free shelf.
          </p>
          <p>
            Every article can be searched instantly, filtered by topic, bookmarked into your personal
            reading list, or read right inside the app without losing your place.
          </p>
          <div className="info-card-actions">
            <button type="button" className="primary-btn" onClick={onExplore}>
              Browse All {totalBlogs} Articles
            </button>
            <button type="button" className="secondary-btn" onClick={onOpenWrite}>
              Contribute a Post
            </button>
          </div>
        </div>

        <div className="info-card">
          <h2>Topics on the Shelf</h2>
          <ul className="topic-breakdown">
            {Object.entries(categoryCounts).map(([category, count]) => (
              <li key={category}>
                <span>{category}</span>
                <strong>{count} {count === 1 ? 'article' : 'articles'}</strong>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function ContactPage({ onBackHome }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Article Suggestion');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please complete your name, email, and message.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <section className="page-section" aria-labelledby="contact-heading">
      <div className="page-hero">
        <span className="eyebrow">Get in Touch</span>
        <h1 id="contact-heading" className="hero-title">
          Contact Mama&apos;s Point
        </h1>
        <p className="hero-subtitle">
          Have a topic request, feedback, or a tutorial you&apos;d like featured? Drop us a note below.
        </p>
      </div>

      <div className="contact-card">
        {submitted ? (
          <div className="contact-success">
            <h2>Thanks, {name}!</h2>
            <p>
              Your note about <strong>{topic}</strong> has been recorded. We appreciate you helping grow
              Mama ke Nuske.
            </p>
            <div className="info-card-actions">
              <button
                type="button"
                className="primary-btn"
                onClick={() => {
                  setName('');
                  setEmail('');
                  setMessage('');
                  setSubmitted(false);
                }}
              >
                Send Another Message
              </button>
              <button type="button" className="secondary-btn" onClick={onBackHome}>
                Back to Explore
              </button>
            </div>
          </div>
        ) : (
          <form className="write-form" onSubmit={handleSubmit}>
            {error && <p className="form-error">{error}</p>}

            <div className="form-row">
              <label className="form-field">
                <span>Your Name *</span>
                <input
                  type="text"
                  placeholder="Ayush Sharma"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </label>

              <label className="form-field">
                <span>Email Address *</span>
                <input
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </label>
            </div>

            <label className="form-field">
              <span>Subject</span>
              <select value={topic} onChange={(e) => setTopic(e.target.value)}>
                <option value="Article Suggestion">Article Suggestion</option>
                <option value="Bug Report / Feedback">Bug Report / Feedback</option>
                <option value="Guest Author Inquiry">Guest Author Inquiry</option>
              </select>
            </label>

            <label className="form-field">
              <span>Message *</span>
              <textarea
                rows={4}
                placeholder="Tell us what you'd like to read or share..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </label>

            <div className="write-form-actions">
              <button type="button" className="secondary-btn" onClick={onBackHome}>
                Back to Explore
              </button>
              <button type="submit" className="primary-btn">
                Send Message
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}

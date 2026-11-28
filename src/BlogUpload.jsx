import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const CATEGORIES = [
  'Tutorial',
  'Programming',
  'Tech News',
  'Design',
  'DevOps',
  'AI',
];

const BlogUpload = ({ onPublish }) => {
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [year, setYear] = useState(String(new Date().getFullYear()));
  const [type, setType] = useState('');
  const [author, setAuthor] = useState('');
  const [poster, setPoster] = useState('');
  const [link, setLink] = useState('');
  const [summary, setSummary] = useState('');
  const [content, setContent] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState(null);

  const handleUpload = async (e) => {
    e.preventDefault();

    const cleanTitle = title.trim();
    const cleanYear = year.trim();
    const cleanContent = content.trim();
    const cleanSummary = summary.trim();

    if (!cleanTitle || !cleanYear || !type) {
      setStatus({
        kind: 'error',
        message: 'Please fill in Title, Year, and Category.',
      });
      return;
    }

    if (!cleanContent && !link.trim()) {
      setStatus({
        kind: 'error',
        message: 'Please provide either a Blog Link or Blog Content.',
      });
      return;
    }

    const paragraphs = cleanContent
      ? cleanContent.split(/\n+/).map((p) => p.trim()).filter(Boolean)
      : [cleanSummary || 'External article submission.'];

    const wordCount = paragraphs.join(' ').split(/\s+/).filter(Boolean).length;
    const readMinutes = Math.max(1, Math.ceil(wordCount / 180));

    const newBlog = {
      id: `custom-${Date.now()}`,
      Title: cleanTitle,
      Year: cleanYear,
      Poster: poster.trim() || 'https://picsum.photos/id/1060/400/300',
      Type: type,
      Author: author.trim() || 'Community Creator',
      ReadTime: `${readMinutes} min read`,
      Link: link.trim(),
      Summary: cleanSummary || paragraphs[0],
      Content: paragraphs,
      isCustom: true,
    };

    setIsSubmitting(true);
    let syncedToServer = false;

    try {
      const response = await fetch('http://localhost:5000/api/blogs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newBlog),
      });
      syncedToServer = response.ok;
    } catch {
      syncedToServer = false;
    } finally {
      setIsSubmitting(false);
    }

    onPublish(newBlog);
    setStatus({
      kind: 'success',
      message: syncedToServer
        ? 'Blog uploaded to your backend server and added to the feed!'
        : 'Backend server not detected — published locally in your browser feed!',
    });

    setTitle('');
    setYear(String(new Date().getFullYear()));
    setType('');
    setAuthor('');
    setPoster('');
    setLink('');
    setSummary('');
    setContent('');
  };

  return (
    <section className="page-section" aria-labelledby="upload-heading">
      <div className="page-hero">
        <span className="eyebrow">Be a Creator</span>
        <h1 id="upload-heading" className="hero-title">
          Upload Blog
        </h1>
        <p className="hero-subtitle">
          Share a tutorial, engineering note, or external resource with Mama&apos;s Point.
        </p>
      </div>

      <div className="upload-card">
        {status && (
          <div
            className={
              status.kind === 'error' ? 'form-error' : 'form-success-banner'
            }
            role="status"
          >
            <span>{status.message}</span>
            {status.kind === 'success' && (
              <button
                type="button"
                className="secondary-btn"
                onClick={() => navigate('/')}
              >
                View in Feed
              </button>
            )}
          </div>
        )}

        <form onSubmit={handleUpload} className="write-form">
          <label className="form-field">
            <span>Title *</span>
            <input
              type="text"
              placeholder="Enter blog title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </label>

          <div className="form-row">
            <label className="form-field">
              <span>Year *</span>
              <input
                type="text"
                placeholder="e.g. 2026"
                value={year}
                onChange={(e) => setYear(e.target.value)}
                required
              />
            </label>

            <label className="form-field">
              <span>Type *</span>
              <select
                value={type}
                onChange={(e) => setType(e.target.value)}
                required
              >
                <option value="">Select Type</option>
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="form-row">
            <label className="form-field">
              <span>Author</span>
              <input
                type="text"
                placeholder="Your name"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
              />
            </label>

            <label className="form-field">
              <span>Poster Image URL (optional)</span>
              <input
                type="url"
                placeholder="https://picsum.photos/id/123/400/300"
                value={poster}
                onChange={(e) => setPoster(e.target.value)}
              />
            </label>
          </div>

          <label className="form-field">
            <span>Blog Link (optional external URL)</span>
            <input
              type="url"
              placeholder="https://yourblog.com/my-post"
              value={link}
              onChange={(e) => setLink(e.target.value)}
            />
          </label>

          <label className="form-field">
            <span>Short Summary (optional)</span>
            <input
              type="text"
              placeholder="One-sentence takeaway shown on the card"
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
            />
          </label>

          <label className="form-field">
            <span>Blog Content (separate paragraphs with Enter)</span>
            <textarea
              rows={6}
              placeholder="Write your full blog content here..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
            />
          </label>

          <div className="write-form-actions">
            <button
              type="button"
              className="secondary-btn"
              onClick={() => navigate('/')}
            >
              Cancel
            </button>
            <button type="submit" className="primary-btn" disabled={isSubmitting}>
              {isSubmitting ? 'Publishing...' : 'Publish Blog'}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default BlogUpload;

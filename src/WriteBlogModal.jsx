import { useEffect, useState } from 'react';
import { CloseIcon } from './components/Icons';

const DEFAULT_CATEGORIES = [
  'Tutorial',
  'Programming',
  'Tech News',
  'Design',
  'DevOps',
  'AI',
];

const WriteBlogModal = ({ onPublish, onClose }) => {
  const [title, setTitle] = useState('');
  const [type, setType] = useState('Tutorial');
  const [author, setAuthor] = useState('');
  const [poster, setPoster] = useState('');
  const [summary, setSummary] = useState('');
  const [content, setContent] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanTitle = title.trim();
    const cleanSummary = summary.trim();
    const cleanContent = content.trim();

    if (!cleanTitle || !cleanSummary || !cleanContent) {
      setError('Please fill in a title, summary, and article content.');
      return;
    }

    const paragraphs = cleanContent
      .split(/\n+/)
      .map((p) => p.trim())
      .filter(Boolean);

    const words = cleanContent.split(/\s+/).filter(Boolean).length;
    const minutes = Math.max(1, Math.ceil(words / 180));

    const newPost = {
      id: `custom-${Date.now()}`,
      Title: cleanTitle,
      Year: String(new Date().getFullYear()),
      Poster: poster.trim() || 'https://picsum.photos/id/1060/400/300',
      Type: type,
      Author: author.trim() || 'Community Contributor',
      ReadTime: `${minutes} min read`,
      Link: '',
      Summary: cleanSummary,
      Content: paragraphs,
      isCustom: true,
    };

    onPublish(newPost);
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="write-modal-title"
      onClick={onClose}
    >
      <div className="modal-panel write-modal" onClick={(e) => e.stopPropagation()}>
        <div className="write-modal-header">
          <div>
            <h2 id="write-modal-title">Publish a New Article</h2>
            <p>Saved locally in your browser so you can preview and bookmark it anytime.</p>
          </div>
          <button
            type="button"
            className="icon-btn"
            aria-label="Close publish form"
            onClick={onClose}
          >
            <CloseIcon size={18} />
          </button>
        </div>

        <form className="write-form" onSubmit={handleSubmit}>
          {error && <p className="form-error">{error}</p>}

          <label className="form-field">
            <span>Title *</span>
            <input
              type="text"
              placeholder="e.g., Clean State Patterns in React 19"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </label>

          <div className="form-row">
            <label className="form-field">
              <span>Category</span>
              <select value={type} onChange={(e) => setType(e.target.value)}>
                {DEFAULT_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </label>

            <label className="form-field">
              <span>Author</span>
              <input
                type="text"
                placeholder="Your name"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
              />
            </label>
          </div>

          <label className="form-field">
            <span>Cover Image URL (optional)</span>
            <input
              type="url"
              placeholder="https://picsum.photos/id/1060/400/300"
              value={poster}
              onChange={(e) => setPoster(e.target.value)}
            />
          </label>

          <label className="form-field">
            <span>Short Summary *</span>
            <input
              type="text"
              placeholder="One-sentence takeaway shown on the blog card"
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
            />
          </label>

          <label className="form-field">
            <span>Article Content * (separate paragraphs with Enter)</span>
            <textarea
              rows={5}
              placeholder="Write your article here..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
            />
          </label>

          <div className="write-form-actions">
            <button type="button" className="secondary-btn" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="primary-btn">
              Publish Article
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default WriteBlogModal;

import { useEffect, useState } from 'react';
import {
  BookmarkIcon,
  ClockIcon,
  CloseIcon,
  ExternalLinkIcon,
  TrashIcon,
} from './components/Icons';
import { FALLBACK_POSTER } from './utils/storage';

const BlogModal = ({ blog, isSaved, onToggleSave, onDeleteCustom, onClose }) => {
  const [imgSrc, setImgSrc] = useState(
    blog?.Poster && blog.Poster !== 'N/A' ? blog.Poster : FALLBACK_POSTER
  );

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

  if (!blog) return null;

  const paragraphs = Array.isArray(blog.Content) && blog.Content.length > 0
    ? blog.Content
    : [blog.Summary || 'No article content available yet.'];

  const hasValidExternalLink =
    blog.Link &&
    /^https?:\/\//i.test(blog.Link) &&
    !blog.Link.includes('mamakalle.blog');

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-article-title"
      onClick={onClose}
    >
      <div className="modal-panel reader-modal" onClick={(e) => e.stopPropagation()}>
        <div className="reader-hero">
          <img
            src={imgSrc}
            alt={blog.Title}
            onError={() => {
              if (imgSrc !== FALLBACK_POSTER) {
                setImgSrc(FALLBACK_POSTER);
              }
            }}
          />
          <button
            type="button"
            className="modal-close-btn"
            aria-label="Close article"
            onClick={onClose}
          >
            <CloseIcon size={20} />
          </button>
          <div className="reader-hero-overlay">
            <span className="blog-type">{blog.Type}</span>
            <h2 id="modal-article-title">{blog.Title}</h2>
          </div>
        </div>

        <div className="reader-content">
          <div className="reader-meta-bar">
            <div className="reader-meta-info">
              <span>By {blog.Author || "Mama's Point"}</span>
              <span>&bull;</span>
              <span>{blog.Year}</span>
              {blog.ReadTime && (
                <>
                  <span>&bull;</span>
                  <span className="reader-readtime">
                    <ClockIcon size={14} />
                    {blog.ReadTime}
                  </span>
                </>
              )}
            </div>

            <div className="reader-actions">
              <button
                type="button"
                className={`pill-action-btn ${isSaved ? 'pill-action-btn--active' : ''}`}
                onClick={() => onToggleSave(blog.id)}
              >
                <BookmarkIcon filled={isSaved} size={16} />
                <span>{isSaved ? 'Saved' : 'Save'}</span>
              </button>

              {hasValidExternalLink && (
                <a
                  href={blog.Link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pill-action-btn"
                >
                  <ExternalLinkIcon size={15} />
                  <span>Reference</span>
                </a>
              )}

              {blog.isCustom && (
                <button
                  type="button"
                  className="pill-action-btn pill-action-btn--danger"
                  onClick={() => onDeleteCustom(blog.id)}
                >
                  <TrashIcon size={15} />
                  <span>Delete</span>
                </button>
              )}
            </div>
          </div>

          {blog.Summary && <p className="reader-summary">{blog.Summary}</p>}

          <div className="reader-body">
            {paragraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogModal;

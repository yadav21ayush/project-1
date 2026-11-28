import { useState } from 'react';
import { BookmarkIcon, ClockIcon } from './components/Icons';
import { FALLBACK_POSTER } from './utils/storage';

const BlogCard = ({ blog, isSaved, onToggleSave, onOpen }) => {
  const initialPoster =
    blog.Poster && blog.Poster !== 'N/A' ? blog.Poster : FALLBACK_POSTER;
  const [imgSrc, setImgSrc] = useState(initialPoster);

  const handleCardKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onOpen(blog);
    }
  };

  return (
    <article
      className="blog-card"
      role="button"
      tabIndex={0}
      aria-label={`Read ${blog.Title}`}
      onClick={() => onOpen(blog)}
      onKeyDown={handleCardKeyDown}
    >
      <div className="blog-card-top">
        <div className="blog-card-badges">
          <span className="blog-year">{blog.Year}</span>
          {blog.isCustom && <span className="blog-custom-badge">Your Post</span>}
        </div>
        <button
          type="button"
          className={`bookmark-btn ${isSaved ? 'bookmark-btn--saved' : ''}`}
          aria-label={isSaved ? `Remove ${blog.Title} from saved` : `Save ${blog.Title}`}
          aria-pressed={isSaved}
          onClick={(e) => {
            e.stopPropagation();
            onToggleSave(blog.id);
          }}
        >
          <BookmarkIcon filled={isSaved} size={17} />
        </button>
      </div>

      <div className="blog-card-media">
        <img
          src={imgSrc}
          alt={blog.Title}
          loading="lazy"
          onError={() => {
            if (imgSrc !== FALLBACK_POSTER) {
              setImgSrc(FALLBACK_POSTER);
            }
          }}
        />
        <div className="blog-card-scrim" aria-hidden="true" />
      </div>

      <div className="blog-card-body">
        <div className="blog-card-meta">
          <span className="blog-type">{blog.Type}</span>
          {blog.ReadTime && (
            <span className="blog-readtime">
              <ClockIcon size={13} />
              {blog.ReadTime}
            </span>
          )}
        </div>
        <h3>{blog.Title}</h3>
        {blog.Summary && <p className="blog-summary">{blog.Summary}</p>}
        <div className="blog-card-footer">
          <span className="blog-author">By {blog.Author || "Mama's Point"}</span>
          <span className="blog-read-cta">Read article &rarr;</span>
        </div>
      </div>
    </article>
  );
};

export default BlogCard;

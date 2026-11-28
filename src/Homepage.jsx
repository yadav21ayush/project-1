import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import BlogCard from './BlogCard';
import { CloseIcon, SearchIcon } from './components/Icons';

const Homepage = ({
  mode = 'home',
  allBlogs,
  categoryCounts,
  savedIds,
  onToggleSave,
  onOpenBlog,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('newest');
  const navigate = useNavigate();

  const isSavedView = mode === 'saved';

  const categories = useMemo(
    () => ['All', ...Object.keys(categoryCounts)],
    [categoryCounts]
  );

  const filteredBlogs = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    const matches = allBlogs.filter((blog) => {
      if (isSavedView && !savedIds.includes(blog.id)) {
        return false;
      }
      if (selectedCategory !== 'All' && blog.Type !== selectedCategory) {
        return false;
      }
      if (!query) return true;

      return (
        blog.Title.toLowerCase().includes(query) ||
        blog.Type.toLowerCase().includes(query) ||
        (blog.Author && blog.Author.toLowerCase().includes(query)) ||
        (blog.Summary && blog.Summary.toLowerCase().includes(query))
      );
    });

    return [...matches].sort((a, b) => {
      if (sortBy === 'oldest') return Number(a.Year) - Number(b.Year);
      if (sortBy === 'title') return a.Title.localeCompare(b.Title);
      return Number(b.Year) - Number(a.Year);
    });
  }, [allBlogs, isSavedView, savedIds, selectedCategory, searchTerm, sortBy]);

  const resetFilters = () => {
    setSearchTerm('');
    setSelectedCategory('All');
    setSortBy('newest');
  };

  const hasActiveFilters =
    searchTerm.trim() !== '' || selectedCategory !== 'All' || sortBy !== 'newest';

  return (
    <>
      <section className="hero">
        <span className="eyebrow">
          {isSavedView ? 'Your Reading List' : "Mama's Point Blog Directory"}
        </span>
        <h1 className="hero-title">
          {isSavedView ? 'Saved Articles' : 'Mama ke Nuske'}
        </h1>
        <p className="hero-subtitle">
          {isSavedView
            ? 'Articles you bookmarked for quick reference and offline reading.'
            : 'A wide range of practical knowledge, coding guides, and inspiration.'}
        </p>

        <form className="search" role="search" onSubmit={(e) => e.preventDefault()}>
          <input
            type="search"
            aria-label="Search blogs by title, category, or author"
            placeholder="Search articles, topics, or authors..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          {searchTerm && (
            <button
              type="button"
              className="search-clear-btn"
              aria-label="Clear search"
              onClick={() => setSearchTerm('')}
            >
              <CloseIcon size={18} />
            </button>
          )}
          <button type="submit" className="search-submit-btn" aria-label="Search blogs">
            <SearchIcon size={22} />
          </button>
        </form>
      </section>

      <section className="controls-bar" aria-label="Filter and sort articles">
        <div className="category-pills" role="tablist" aria-label="Blog categories">
          {categories.map((category) => {
            const count =
              category === 'All'
                ? isSavedView
                  ? savedIds.length
                  : allBlogs.length
                : categoryCounts[category] || 0;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={selectedCategory === category}
                className={`category-pill ${
                  selectedCategory === category ? 'category-pill--active' : ''
                }`}
                onClick={() => setSelectedCategory(category)}
              >
                <span>{category}</span>
                {!isSavedView && <small>{count}</small>}
              </button>
            );
          })}
        </div>

        <div className="controls-meta">
          <span className="result-count">
            Showing <strong>{filteredBlogs.length}</strong>{' '}
            {filteredBlogs.length === 1 ? 'article' : 'articles'}
          </span>

          <label className="sort-control">
            <span>Sort:</span>
            <select
              aria-label="Sort articles"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="title">Title (A–Z)</option>
            </select>
          </label>
        </div>
      </section>

      {filteredBlogs.length > 0 ? (
        <section className="container" aria-label="Blog articles">
          {filteredBlogs.map((blog) => (
            <BlogCard
              key={blog.id}
              blog={blog}
              isSaved={savedIds.includes(blog.id)}
              onToggleSave={onToggleSave}
              onOpen={onOpenBlog}
            />
          ))}
        </section>
      ) : (
        <section className="empty">
          <h2>
            {isSavedView && savedIds.length === 0
              ? 'Your reading list is empty'
              : 'No matching articles found'}
          </h2>
          <p>
            {isSavedView && savedIds.length === 0
              ? 'Tap the bookmark icon on any blog card to save it here for later.'
              : 'Try adjusting your search keywords or switching category filters.'}
          </p>
          {isSavedView && savedIds.length === 0 ? (
            <button type="button" className="primary-btn" onClick={() => navigate('/')}>
              Explore Articles
            </button>
          ) : (
            hasActiveFilters && (
              <button type="button" className="secondary-btn" onClick={resetFilters}>
                Reset Filters
              </button>
            )
          )}
        </section>
      )}
    </>
  );
};

export default Homepage;

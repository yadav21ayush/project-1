import { useState, useEffect, useMemo } from 'react';
import './App.css';
import blogData from './blogData.json';
import Navbar from './Navbar';
import BlogCard from './BlogCard';
import BlogModal from './BlogModal';
import WriteBlogModal from './WriteBlogModal';
import { AboutPage, ContactPage } from './Pages';
import { CloseIcon, SearchIcon } from './components/Icons';
import {
  loadBookmarks,
  saveBookmarks,
  loadCustomPosts,
  saveCustomPosts,
} from './utils/storage';

function getPageFromHash() {
  const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  if (hash === 'saved' || hash === 'about' || hash === 'contact') {
    return hash;
  }
  return 'home';
}

const App = () => {
  const [activePage, setActivePage] = useState(getPageFromHash);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('newest');
  const [savedIds, setSavedIds] = useState(loadBookmarks);
  const [customPosts, setCustomPosts] = useState(loadCustomPosts);
  const [activeBlog, setActiveBlog] = useState(null);
  const [isWriteOpen, setIsWriteOpen] = useState(false);

  useEffect(() => {
    const onHashChange = () => setActivePage(getPageFromHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (pageId) => {
    setActivePage(pageId);
    const targetHash = pageId === 'home' ? '#/' : `#/${pageId}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const allBlogs = useMemo(
    () => [...customPosts, ...blogData],
    [customPosts]
  );

  const categoryCounts = useMemo(() => {
    const counts = {};
    for (const blog of allBlogs) {
      counts[blog.Type] = (counts[blog.Type] || 0) + 1;
    }
    return counts;
  }, [allBlogs]);

  const categories = useMemo(
    () => ['All', ...Object.keys(categoryCounts)],
    [categoryCounts]
  );

  const toggleBookmark = (blogId) => {
    setSavedIds((prev) => {
      const next = prev.includes(blogId)
        ? prev.filter((id) => id !== blogId)
        : [...prev, blogId];
      saveBookmarks(next);
      return next;
    });
  };

  const handlePublishPost = (newPost) => {
    setCustomPosts((prev) => {
      const next = [newPost, ...prev];
      saveCustomPosts(next);
      return next;
    });
    setIsWriteOpen(false);
    setSelectedCategory('All');
    setSearchTerm('');
    navigate('home');
    setActiveBlog(newPost);
  };

  const handleDeleteCustom = (blogId) => {
    setCustomPosts((prev) => {
      const next = prev.filter((post) => post.id !== blogId);
      saveCustomPosts(next);
      return next;
    });
    setSavedIds((prev) => {
      const next = prev.filter((id) => id !== blogId);
      saveBookmarks(next);
      return next;
    });
    setActiveBlog(null);
  };

  const filteredBlogs = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    const matches = allBlogs.filter((blog) => {
      if (activePage === 'saved' && !savedIds.includes(blog.id)) {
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
  }, [allBlogs, activePage, savedIds, selectedCategory, searchTerm, sortBy]);

  const resetFilters = () => {
    setSearchTerm('');
    setSelectedCategory('All');
    setSortBy('newest');
  };

  const hasActiveFilters =
    searchTerm.trim() !== '' || selectedCategory !== 'All' || sortBy !== 'newest';

  return (
    <div className="app-shell">
      <Navbar
        activePage={activePage}
        onNavigate={navigate}
        savedCount={savedIds.length}
        totalCount={allBlogs.length}
        customCount={customPosts.length}
        onOpenWrite={() => setIsWriteOpen(true)}
      />

      <main className="app">
        {activePage === 'about' && (
          <AboutPage
            totalBlogs={allBlogs.length}
            categoryCounts={categoryCounts}
            onExplore={() => navigate('home')}
            onOpenWrite={() => setIsWriteOpen(true)}
          />
        )}

        {activePage === 'contact' && (
          <ContactPage onBackHome={() => navigate('home')} />
        )}

        {(activePage === 'home' || activePage === 'saved') && (
          <>
            <section className="hero">
              <span className="eyebrow">
                {activePage === 'saved' ? 'Your Reading List' : "Mama's Point Blog Directory"}
              </span>
              <h1 className="hero-title">
                {activePage === 'saved' ? 'Saved Articles' : 'Mama ke Nuske'}
              </h1>
              <p className="hero-subtitle">
                {activePage === 'saved'
                  ? 'Articles you bookmarked for quick reference and offline reading.'
                  : 'A wide range of practical knowledge, coding guides, and inspiration.'}
              </p>

              <form
                className="search"
                role="search"
                onSubmit={(e) => e.preventDefault()}
              >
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
                <button
                  type="submit"
                  className="search-submit-btn"
                  aria-label="Search blogs"
                >
                  <SearchIcon size={22} />
                </button>
              </form>
            </section>

            <section className="controls-bar" aria-label="Filter and sort articles">
              <div className="category-pills" role="tablist" aria-label="Blog categories">
                {categories.map((category) => {
                  const count =
                    category === 'All'
                      ? activePage === 'saved'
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
                      {activePage !== 'saved' && <small>{count}</small>}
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
                    onToggleSave={toggleBookmark}
                    onOpen={setActiveBlog}
                  />
                ))}
              </section>
            ) : (
              <section className="empty">
                <h2>
                  {activePage === 'saved' && savedIds.length === 0
                    ? 'Your reading list is empty'
                    : 'No matching articles found'}
                </h2>
                <p>
                  {activePage === 'saved' && savedIds.length === 0
                    ? 'Tap the bookmark icon on any blog card to save it here for later.'
                    : 'Try adjusting your search keywords or switching category filters.'}
                </p>
                {activePage === 'saved' && savedIds.length === 0 ? (
                  <button
                    type="button"
                    className="primary-btn"
                    onClick={() => navigate('home')}
                  >
                    Explore Articles
                  </button>
                ) : (
                  hasActiveFilters && (
                    <button
                      type="button"
                      className="secondary-btn"
                      onClick={resetFilters}
                    >
                      Reset Filters
                    </button>
                  )
                )}
              </section>
            )}
          </>
        )}
      </main>

      <footer className="footer">
        <p>
          Mama ke Nuske &bull; Curated at <strong>Mama&apos;s Point</strong>
        </p>
      </footer>

      {activeBlog && (
        <BlogModal
          blog={activeBlog}
          isSaved={savedIds.includes(activeBlog.id)}
          onToggleSave={toggleBookmark}
          onDeleteCustom={handleDeleteCustom}
          onClose={() => setActiveBlog(null)}
        />
      )}

      {isWriteOpen && (
        <WriteBlogModal
          onPublish={handlePublishPost}
          onClose={() => setIsWriteOpen(false)}
        />
      )}
    </div>
  );
};

export default App;

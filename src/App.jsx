import { useState, useMemo } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import './App.css';
import blogData from './blogData.json';
import Navbar from './Navbar';
import Homepage from './Homepage';
import BlogUpload from './BlogUpload';
import BlogModal from './BlogModal';
import { AboutPage, ContactPage } from './Pages';
import {
  loadBookmarks,
  saveBookmarks,
  loadCustomPosts,
  saveCustomPosts,
} from './utils/storage';

const AppRoutes = () => {
  const [savedIds, setSavedIds] = useState(loadBookmarks);
  const [customPosts, setCustomPosts] = useState(loadCustomPosts);
  const [activeBlog, setActiveBlog] = useState(null);
  const navigate = useNavigate();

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

  return (
    <div className="app-shell">
      <Navbar
        savedCount={savedIds.length}
        totalCount={allBlogs.length}
        customCount={customPosts.length}
      />

      <main className="app">
        <Routes>
          <Route
            path="/"
            element={
              <Homepage
                mode="home"
                allBlogs={allBlogs}
                categoryCounts={categoryCounts}
                savedIds={savedIds}
                onToggleSave={toggleBookmark}
                onOpenBlog={setActiveBlog}
              />
            }
          />
          <Route
            path="/saved"
            element={
              <Homepage
                mode="saved"
                allBlogs={allBlogs}
                categoryCounts={categoryCounts}
                savedIds={savedIds}
                onToggleSave={toggleBookmark}
                onOpenBlog={setActiveBlog}
              />
            }
          />
          <Route
            path="/upload"
            element={<BlogUpload onPublish={handlePublishPost} />}
          />
          <Route
            path="/about"
            element={
              <AboutPage
                totalBlogs={allBlogs.length}
                categoryCounts={categoryCounts}
                onExplore={() => navigate('/')}
                onOpenWrite={() => navigate('/upload')}
              />
            }
          />
          <Route
            path="/contact"
            element={<ContactPage onBackHome={() => navigate('/')} />}
          />
          <Route
            path="*"
            element={
              <Homepage
                mode="home"
                allBlogs={allBlogs}
                categoryCounts={categoryCounts}
                savedIds={savedIds}
                onToggleSave={toggleBookmark}
                onOpenBlog={setActiveBlog}
              />
            }
          />
        </Routes>
      </main>

      <footer className="footer">
        <p>
          Mama ke Nuske &bull; Curated at <strong>Mama&apos;s Point</strong>
        </p>
      </footer>

      {activeBlog && (
        <BlogModal
          key={activeBlog.id}
          blog={activeBlog}
          isSaved={savedIds.includes(activeBlog.id)}
          onToggleSave={toggleBookmark}
          onDeleteCustom={handleDeleteCustom}
          onClose={() => setActiveBlog(null)}
        />
      )}
    </div>
  );
};

const App = () => (
  <Router>
    <AppRoutes />
  </Router>
);

export default App;

const BOOKMARKS_KEY = 'mamas_point_bookmarks_v1';
const CUSTOM_POSTS_KEY = 'mamas_point_custom_posts_v1';

export const FALLBACK_POSTER =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#1f2123"/>
          <stop offset="100%" stop-color="#343739"/>
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#g)"/>
      <circle cx="200" cy="128" r="36" fill="none" stroke="#f9d3b4" stroke-width="2.5" opacity="0.7"/>
      <path d="M185 128h30M200 113v30" stroke="#f9d3b4" stroke-width="2.5" stroke-linecap="round" opacity="0.7"/>
      <text x="200" y="194" text-anchor="middle" fill="#f9d3b4" font-family="sans-serif" font-size="16" font-weight="600">Mama's Point</text>
      <text x="200" y="216" text-anchor="middle" fill="#a1a1a1" font-family="sans-serif" font-size="12">Article Cover</text>
    </svg>`
  );

export function loadBookmarks() {
  try {
    const raw = localStorage.getItem(BOOKMARKS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveBookmarks(ids) {
  try {
    localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(ids));
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}

export function loadCustomPosts() {
  try {
    const raw = localStorage.getItem(CUSTOM_POSTS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveCustomPosts(posts) {
  try {
    localStorage.setItem(CUSTOM_POSTS_KEY, JSON.stringify(posts));
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}

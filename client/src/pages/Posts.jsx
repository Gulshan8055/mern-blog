import { useEffect, useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import api from "../services/api";
import PostCard from "../components/PostCard";
export default function Posts() {
  const [posts, setPosts] = useState([]),
    [q, setQ] = useState(""),
    [category, setCategory] = useState("All");
  useEffect(() => {
    api
      .get("/posts")
      .then((r) => setPosts(r.data))
      .catch(() => {});
  }, []);
  const categories = ["All", ...new Set(posts.map((p) => p.category))];
  const filtered = posts.filter(
    (p) =>
      (category === "All" || p.category === category) &&
      `${p.title} ${p.excerpt}`.toLowerCase().includes(q.toLowerCase()),
  );
  return (
    <section className="page-shell">
      <div className="page-intro">
        <div className="eyebrow">THE INKWELL ARCHIVE</div>
        <h1>
          Stories for the <em>curious.</em>
        </h1>
        <p>Ideas, lessons, and perspectives from people who love to share.</p>
      </div>
      <div className="filter-row">
        <div className="search-box">
          <Search size={18} />
          <input
            placeholder="Search stories…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </div>
        <div className="category-pills">
          <SlidersHorizontal size={16} />
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={category === c ? "active" : ""}
            >
              {c}
            </button>
          ))}
        </div>
      </div>
      {filtered.length ? (
        <div className="post-grid">
          {filtered.map((p) => (
            <PostCard key={p._id} post={p} />
          ))}
        </div>
      ) : (
        <div className="empty-state">No stories found. Try another search.</div>
      )}
    </section>
  );
}

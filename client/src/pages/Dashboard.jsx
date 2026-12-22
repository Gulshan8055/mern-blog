import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Plus,
  FileText,
  Heart,
  MessageCircle,
  ArrowUpRight,
  Trash2,
  Edit3,
} from "lucide-react";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";
export default function Dashboard() {
  const { user, setUser } = useAuth();
  const [posts, setPosts] = useState([]);
  useEffect(() => {
    api
      .get("/posts/mine")
      .then((r) => setPosts(r.data))
      .catch(() => {});
  }, []);
  async function remove(id) {
    if (!confirm("Delete this post permanently?")) return;
    await api.delete(`/posts/${id}`);
    setPosts((p) => p.filter((x) => x._id !== id));
  }
  return (
    <section className="dashboard-shell">
      <div className="dashboard-welcome">
        <div>
          <div className="eyebrow">YOUR CREATOR SPACE</div>
          <h1>
            Hello, {user.name.split(" ")[0]}
            <em>.</em>
          </h1>
          <p>Keep your ideas moving. Your stories live here.</p>
        </div>
        <Link to="/create" className="button button-dark">
          <Plus size={17} /> Write a story
        </Link>
      </div>
      <div className="stats-grid">
        <div className="stat-card">
          <span>
            <FileText size={18} />
          </span>
          <b>{posts.length}</b>
          <small>Stories published</small>
        </div>
        <div className="stat-card">
          <span>
            <Heart size={18} />
          </span>
          <b>{posts.reduce((n, p) => n + (p.likes?.length || 0), 0)}</b>
          <small>Total likes</small>
        </div>
        <div className="stat-card">
          <span>
            <MessageCircle size={18} />
          </span>
          <b>{posts.reduce((n, p) => n + (p.comments?.length || 0), 0)}</b>
          <small>Conversations</small>
        </div>
      </div>
      <div className="dashboard-content">
        <div className="dashboard-section-head">
          <div>
            <div className="eyebrow">YOUR WRITING</div>
            <h2>My stories</h2>
          </div>
          <Link to="/create" className="text-link">
            New post <Plus size={16} />
          </Link>
        </div>
        {posts.length ? (
          posts.map((p) => (
            <div className="manage-row" key={p._id}>
              <img src={p.coverImage} alt="" />
              <div className="manage-info">
                <b>{p.title}</b>
                <small>
                  {p.category} · {new Date(p.createdAt).toLocaleDateString()}
                </small>
              </div>
              <span className="manage-count">
                <Heart size={14} />
                {p.likes?.length || 0}
              </span>
              <Link to={`/edit/${p._id}`} className="icon-button" title="Edit">
                <Edit3 size={17} />
              </Link>
              <button
                onClick={() => remove(p._id)}
                className="icon-button danger"
                title="Delete"
              >
                <Trash2 size={17} />
              </button>
            </div>
          ))
        ) : (
          <div className="empty-state">
            You haven't published a story yet. Your first one is waiting to
            happen.
          </div>
        )}
        <div className="profile-card">
          <div className="avatar avatar-large">{user.name[0]}</div>
          <div>
            <b>{user.name}</b>
            <p>{user.bio || "Add a short bio to introduce yourself."}</p>
            <Link to="/profile" className="text-link">
              Edit profile <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

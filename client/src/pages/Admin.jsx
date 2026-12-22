import { useEffect, useState } from "react";
import {
  Users,
  FileText,
  MessageCircle,
  ShieldCheck,
  Trash2,
  RefreshCw,
} from "lucide-react";
import api from "../services/api";
export default function Admin() {
  const [stats, setStats] = useState({ users: 0, posts: 0, comments: 0 }),
    [users, setUsers] = useState([]),
    [comments, setComments] = useState([]),
    [tab, setTab] = useState("users"),
    [error, setError] = useState("");
  async function load() {
    try {
      const [s, u, c] = await Promise.all([
        api.get("/admin/stats"),
        api.get("/admin/users"),
        api.get("/admin/comments"),
      ]);
      setStats(s.data);
      setUsers(u.data);
      setComments(c.data);
    } catch (e) {
      setError(e.response?.data?.message || "Could not load admin data");
    }
  }
  useEffect(() => {
    load();
  }, []);
  async function role(id) {
    await api.patch(`/admin/users/${id}/role`);
    load();
  }
  async function remove(id) {
    if (confirm("Delete this user and all their posts?")) {
      await api.delete(`/admin/users/${id}`);
      load();
    }
  }
  return (
    <section className="dashboard-shell">
      <div className="dashboard-welcome">
        <div>
          <div className="eyebrow">INKWELL CONTROL ROOM</div>
          <h1>
            Admin <em>overview.</em>
          </h1>
          <p>Keep the community healthy and the stories flowing.</p>
        </div>
        <button className="button button-outline" onClick={load}>
          <RefreshCw size={16} /> Refresh
        </button>
      </div>
      {error && <p className="form-error">{error}</p>}
      <div className="stats-grid">
        <div className="stat-card">
          <span>
            <Users size={18} />
          </span>
          <b>{stats.users}</b>
          <small>Community members</small>
        </div>
        <div className="stat-card">
          <span>
            <FileText size={18} />
          </span>
          <b>{stats.posts}</b>
          <small>Published stories</small>
        </div>
        <div className="stat-card">
          <span>
            <MessageCircle size={18} />
          </span>
          <b>{stats.comments}</b>
          <small>Comments posted</small>
        </div>
      </div>
      <div className="admin-panel">
        <div className="admin-tabs">
          <button
            className={tab === "users" ? "selected" : ""}
            onClick={() => setTab("users")}
          >
            <Users size={16} /> Users ({users.length})
          </button>
          <button
            className={tab === "comments" ? "selected" : ""}
            onClick={() => setTab("comments")}
          >
            <MessageCircle size={16} /> Comments ({comments.length})
          </button>
        </div>
        {tab === "users" ? (
          <div className="admin-table">
            <div className="admin-table-head">
              <span>Member</span>
              <span>Role</span>
              <span>Joined</span>
              <span>Actions</span>
            </div>
            {users.map((u) => (
              <div className="admin-table-row" key={u._id}>
                <div className="member-cell">
                  <span className="avatar">{u.name[0]}</span>
                  <span>
                    <b>{u.name}</b>
                    <small>{u.email}</small>
                  </span>
                </div>
                <span>
                  <i className={`role-tag ${u.role}`}>{u.role}</i>
                </span>
                <span>{new Date(u.createdAt).toLocaleDateString()}</span>
                <span className="table-actions">
                  <button onClick={() => role(u._id)} title="Toggle role">
                    <ShieldCheck size={16} />
                  </button>
                  <button
                    onClick={() => remove(u._id)}
                    className="danger"
                    title="Delete user"
                  >
                    <Trash2 size={16} />
                  </button>
                </span>
              </div>
            ))}
          </div>
        ) : (
          <div className="admin-comments">
            {comments.map((c) => (
              <div className="admin-comment" key={c._id}>
                <div>
                  <b>{c.user?.name || "Member"}</b>
                  <small>
                    {" "}
                    on {c.postTitle} ·{" "}
                    {new Date(c.createdAt).toLocaleDateString()}
                  </small>
                  <p>{c.text}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

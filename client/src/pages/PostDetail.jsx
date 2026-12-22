import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { Heart, MessageCircle, ArrowLeft, Send } from "lucide-react";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";
export default function PostDetail() {
  const { id } = useParams(),
    [post, setPost] = useState(null),
    [comment, setComment] = useState(""),
    [error, setError] = useState("");
  const { user } = useAuth(),
    navigate = useNavigate();
  const load = () =>
    api
      .get(`/posts/${id}`)
      .then((r) => setPost(r.data))
      .catch(() => setError("This story could not be found."));
  useEffect(() => {
    load();
  }, [id]);
  async function like() {
    if (!user) return navigate("/login", { state: { from: `/posts/${id}` } });
    await api.post(`/posts/${id}/like`);
    load();
  }
  async function addComment(e) {
    e.preventDefault();
    if (!user) return navigate("/login", { state: { from: `/posts/${id}` } });
    try {
      await api.post(`/posts/${id}/comments`, { text: comment });
      setComment("");
      load();
    } catch (e) {
      setError(e.response?.data?.message || "Could not add comment");
    }
  }
  if (!post) return <div className="loading">{error || "Loading story…"}</div>;
  return (
    <article className="article-page">
      <Link to="/posts" className="back-link">
        <ArrowLeft size={16} /> Back to stories
      </Link>
      <div className="article-head">
        <div className="eyebrow">
          {post.category} · {new Date(post.createdAt).toLocaleDateString()}
        </div>
        <h1>{post.title}</h1>
        <p className="article-excerpt">{post.excerpt}</p>
        <div className="article-byline">
          <span className="avatar">{post.author?.name?.[0]}</span>
          <span>
            <b>{post.author?.name}</b>
            <small>Contributor</small>
          </span>
          <span className="article-read">
            {Math.max(1, Math.ceil(post.content.split(" ").length / 200))} min
            read
          </span>
        </div>
      </div>
      {post.coverImage && (
        <img className="article-cover" src={post.coverImage} alt="" />
      )}
      <div className="article-content">
        {post.content
          .split("\n")
          .filter(Boolean)
          .map((p, i) => (
            <p key={i}>{p}</p>
          ))}
      </div>
      <div className="article-actions">
        <button onClick={like} className="action-button">
          <Heart size={18} /> {post.likes?.length || 0} likes
        </button>
        <span>
          <MessageCircle size={18} /> {post.comments?.length || 0} comments
        </span>
      </div>
      <section className="comments-section">
        <h2>
          Conversation <span>({post.comments?.length || 0})</span>
        </h2>
        <form className="comment-form" onSubmit={addComment}>
          <input
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder={
              user
                ? "Share a thoughtful comment…"
                : "Log in to join the conversation"
            }
            disabled={!user}
            required
          />
          <button
            className="button button-dark"
            disabled={!user || !comment.trim()}
          >
            Post <Send size={15} />
          </button>
        </form>
        {!user && (
          <p className="muted-note">
            <Link to="/login">Log in</Link> or <Link to="/signup">sign up</Link>{" "}
            to like and comment.
          </p>
        )}
        {error && <p className="form-error">{error}</p>}
        <div className="comment-list">
          {post.comments?.map((c) => (
            <div className="comment" key={c._id}>
              <span className="avatar">{c.user?.name?.[0] || "U"}</span>
              <div>
                <b>{c.user?.name || "Member"}</b>
                <small>{new Date(c.createdAt).toLocaleDateString()}</small>
                <p>{c.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </article>
  );
}

import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { ArrowLeft, ImagePlus, Send } from "lucide-react";
import api from "../services/api";
export default function Editor() {
  const { id } = useParams(),
    editing = Boolean(id),
    navigate = useNavigate();
  const [form, setForm] = useState({
      title: "",
      excerpt: "",
      content: "",
      coverImage: "",
      category: "Development",
      tags: "",
    }),
    [error, setError] = useState(""),
    [busy, setBusy] = useState(false);
  useEffect(() => {
    if (editing)
      api
        .get(`/posts/${id}`)
        .then(({ data: p }) =>
          setForm({
            title: p.title,
            excerpt: p.excerpt,
            content: p.content,
            coverImage: p.coverImage || "",
            category: p.category,
            tags: p.tags?.join(", ") || "",
          }),
        )
        .catch(() => setError("Post not found"));
  }, [id]);
  function change(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }
  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const data = {
        ...form,
        tags: form.tags
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean),
      };
      const res = editing
        ? await api.put(`/posts/${id}`, data)
        : await api.post("/posts", data);
      navigate(`/posts/${res.data._id}`);
    } catch (e) {
      setError(e.response?.data?.message || "Unable to save post");
    } finally {
      setBusy(false);
    }
  }
  return (
    <section className="editor-shell">
      <Link to="/dashboard" className="back-link">
        <ArrowLeft size={16} /> Back to dashboard
      </Link>
      <div className="editor-heading">
        <div className="eyebrow">THE WORLD IS LISTENING</div>
        <h1>
          {editing ? "Refine your" : "Create a new"} <em>story.</em>
        </h1>
        <p>Take your time. The best stories are worth telling well.</p>
      </div>
      <form className="editor-form" onSubmit={submit}>
        <label>
          Story title
          <input
            name="title"
            required
            maxLength="140"
            value={form.title}
            onChange={change}
            placeholder="Give your story a title…"
          />
        </label>
        <label>
          Short introduction
          <textarea
            name="excerpt"
            required
            maxLength="300"
            rows="2"
            value={form.excerpt}
            onChange={change}
            placeholder="A sentence or two to draw readers in…"
          />
        </label>
        <div className="form-two">
          <label>
            Category
            <select name="category" value={form.category} onChange={change}>
              {[
                "Development",
                "Backend",
                "Frontend",
                "Design",
                "Career",
                "Lifestyle",
                "Technology",
                "General",
              ].map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </label>
          <label>
            Tags <small>(comma separated)</small>
            <input
              name="tags"
              value={form.tags}
              onChange={change}
              placeholder="react, learning, ideas"
            />
          </label>
        </div>
        <label>
          Cover image URL <small>(optional)</small>
          <div className="input-icon">
            <ImagePlus size={17} />
            <input
              name="coverImage"
              value={form.coverImage}
              onChange={change}
              placeholder="https://example.com/image.jpg"
            />
          </div>
        </label>
        <label>
          Your story
          <textarea
            className="story-editor"
            name="content"
            required
            rows="13"
            value={form.content}
            onChange={change}
            placeholder="Start writing here…"
          />
        </label>
        {error && <p className="form-error">{error}</p>}
        <div className="editor-footer">
          <span>Your story will be published immediately.</span>
          <button className="button button-dark" disabled={busy}>
            {busy ? "Saving…" : editing ? "Save changes" : "Publish story"}{" "}
            <Send size={16} />
          </button>
        </div>
      </form>
    </section>
  );
}

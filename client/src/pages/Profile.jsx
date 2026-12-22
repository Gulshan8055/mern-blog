import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";
import { Save } from "lucide-react";
export default function Profile() {
  const { user, setUser } = useAuth();
  const [form, setForm] = useState({
      name: user.name,
      bio: user.bio || "",
      avatar: user.avatar || "",
    }),
    [message, setMessage] = useState("");
  async function submit(e) {
    e.preventDefault();
    try {
      const { data } = await api.put("/users/profile", form);
      setUser(data.user);
      setMessage("Profile updated successfully.");
    } catch (e) {
      setMessage(e.response?.data?.message || "Unable to update profile");
    }
  }
  return (
    <section className="profile-shell">
      <div className="eyebrow">YOUR PUBLIC IDENTITY</div>
      <h1>
        Make it <em>yours.</em>
      </h1>
      <p>Tell the community a little about the person behind the stories.</p>
      <form className="editor-form" onSubmit={submit}>
        <label>
          Display name
          <input
            value={form.name}
            required
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
        </label>
        <label>
          Short bio
          <textarea
            rows="4"
            maxLength="300"
            value={form.bio}
            onChange={(e) => setForm({ ...form, bio: e.target.value })}
            placeholder="What are you curious about?"
          />
        </label>
        <label>
          Avatar image URL
          <input
            value={form.avatar}
            onChange={(e) => setForm({ ...form, avatar: e.target.value })}
            placeholder="https://…"
          />
        </label>
        {message && <p className="success-note">{message}</p>}
        <button className="button button-dark">
          <Save size={16} /> Save profile
        </button>
      </form>
    </section>
  );
}

import { Link } from "react-router-dom";
import { Heart, MessageCircle, ArrowUpRight } from "lucide-react";
export default function PostCard({ post }) {
  return (
    <article className="post-card">
      <Link to={`/posts/${post._id}`} className="post-image">
        <img
          src={
            post.coverImage ||
            "https://images.unsplash.com/photo-1455390582262-044cdeepa?auto=format&fit=crop&w=1200&q=80"
          }
          alt=""
        />
        <span>{post.category}</span>
      </Link>
      <div className="post-card-body">
        <div className="post-meta">
          {new Date(post.createdAt).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
          })}{" "}
          <i />{" "}
          {Math.max(1, Math.ceil((post.content || "").split(" ").length / 200))}{" "}
          min read
        </div>
        <h3>
          <Link to={`/posts/${post._id}`}>{post.title}</Link>
        </h3>
        <p>{post.excerpt}</p>
        <div className="post-card-bottom">
          <span className="author-mini">
            <span className="avatar">{post.author?.name?.[0] || "I"}</span>
            {post.author?.name || "InkWell author"}
          </span>
          <span className="post-counts">
            <Heart size={15} />
            {post.likes?.length || 0}
            <MessageCircle size={15} />
            {post.comments?.length || 0}
            <ArrowUpRight size={16} />
          </span>
        </div>
      </div>
    </article>
  );
}

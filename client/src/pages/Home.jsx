import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Feather, Sparkles } from "lucide-react";
import api from "../services/api";
import PostCard from "../components/PostCard";
export default function Home() {
  const [posts, setPosts] = useState([]);
  useEffect(() => {
    api
      .get("/posts")
      .then((r) => setPosts(r.data))
      .catch(() => {});
  }, []);
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow">
            <Sparkles size={14} /> IDEAS, STORIES & PERSPECTIVES
          </div>
          <h1>
            Words have the
            <br />
            <em>power to move.</em>
          </h1>
          <p>
            A space for curious minds to share what they're learning, building,
            and discovering. Find your next idea here.
          </p>
          <div className="hero-actions">
            <Link to="/posts" className="button button-dark">
              Explore stories <ArrowRight size={17} />
            </Link>
            <Link to="/dashboard" className="text-link">
              Start writing <ArrowUpRight size={16} />
            </Link>
          </div>
          <div className="hero-proof">
            <div className="proof-avatars">
              <b>A</b>
              <b>R</b>
              <b>M</b>
              <b>+</b>
            </div>
            <span>Made for readers & creators</span>
          </div>
        </div>
        <div className="hero-art">
          <div className="art-orbit orbit-one" />
          <div className="art-orbit orbit-two" />
          <div className="art-note">
            <Feather size={24} />
            <span>
              Write what
              <br />
              moves you.
            </span>
          </div>
          <div className="art-sticker">
            YOUR NEXT
            <br />
            CHAPTER ↗
          </div>
          <div className="art-leaf">✳</div>
        </div>
        <div className="hero-index">01 / A PLACE TO BEGIN</div>
      </section>
      <section className="section latest-section">
        <div className="section-heading">
          <div>
            <div className="eyebrow">THE READING ROOM</div>
            <h2>
              Fresh from the <em>community.</em>
            </h2>
          </div>
          <Link to="/posts" className="text-link">
            All stories <ArrowRight size={16} />
          </Link>
        </div>
        {posts.length ? (
          <div className="post-grid">
            {posts.slice(0, 3).map((p) => (
              <PostCard key={p._id} post={p} />
            ))}
          </div>
        ) : (
          <div className="empty-state">Your reading list is warming up…</div>
        )}
      </section>
      <section className="write-banner">
        <div>
          <div className="eyebrow">HAVE SOMETHING TO SAY?</div>
          <h2>
            Your story deserves
            <br />
            <em>a place to land.</em>
          </h2>
        </div>
        <Link to="/signup" className="button button-light">
          Join the community <ArrowUpRight size={17} />
        </Link>
      </section>
    </>
  );
}

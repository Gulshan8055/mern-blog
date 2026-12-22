import { Link } from "react-router-dom";
import { useState } from "react";
import { Mail, ArrowUpRight, Send } from "lucide-react";
export function About() {
  return (
    <section className="static-page">
      <div className="eyebrow">A NOTE ABOUT US</div>
      <h1>
        Good ideas grow
        <br />
        when they're <em>shared.</em>
      </h1>
      <p className="static-lead">
        InkWell is a home for curious people who believe that stories can teach,
        connect, and inspire.
      </p>
      <div className="static-columns">
        <div>
          <h2>Why InkWell?</h2>
          <p>
            The internet is full of noise. We wanted to make a little more room
            for thoughtful writing: practical lessons, personal discoveries,
            creative experiments, and honest perspectives.
          </p>
        </div>
        <div>
          <h2>Who is it for?</h2>
          <p>
            For builders, readers, makers, learners, and anyone with something
            worth sharing. Read without an account, or join the community to
            publish your own work and take part in conversations.
          </p>
          <Link to="/signup" className="text-link">
            Become a contributor <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
export function Contact() {
  const [sent, setSent] = useState(false);
  function submit(e) {
    e.preventDefault();
    setSent(true);
  }
  return (
    <section className="contact-layout">
      <div>
        <div className="eyebrow">SAY HELLO</div>
        <h1>
          We'd love to
          <br />
          hear <em>from you.</em>
        </h1>
        <p>Have a question, idea, or just want to say hello? Send us a note.</p>
        <div className="contact-email">
          <Mail size={19} /> hello@inkwell.dev
        </div>
      </div>
      <form className="editor-form contact-form" onSubmit={submit}>
        <label>
          Your name
          <input required placeholder="Your name" />
        </label>
        <label>
          Email address
          <input type="email" required placeholder="you@example.com" />
        </label>
        <label>
          What's on your mind?
          <textarea required rows="5" placeholder="Write your message…" />
        </label>
        {sent && (
          <p className="success-note">
            Thanks for reaching out! This demo form does not send messages to a
            server yet.
          </p>
        )}
        <button className="button button-dark">
          Send message <Send size={16} />
        </button>
      </form>
    </section>
  );
}

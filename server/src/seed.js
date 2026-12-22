import "dotenv/config";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import User from "./models/User.js";
import Post from "./models/Post.js";
await mongoose.connect(process.env.MONGO_URI);
await User.deleteMany({});
await Post.deleteMany({});
const password = await bcrypt.hash("Password123!", 12);
const [admin, ava, rohan, meera] = await User.create([
  {
    name: "Blog Admin",
    email: "admin@inkwell.dev",
    password,
    role: "admin",
    bio: "Curating thoughtful stories.",
  },
  {
    name: "Ava Sharma",
    email: "ava@example.com",
    password,
    bio: "Frontend developer who loves clean interfaces.",
  },
  {
    name: "Rohan Mehta",
    email: "rohan@example.com",
    password,
    bio: "Building products and learning in public.",
  },
  {
    name: "Meera Kapoor",
    email: "meera@example.com",
    password,
    bio: "Designer, reader, and weekend photographer.",
  },
]);
const samples = [
  [
    "A practical guide to learning React",
    "A friendly roadmap for moving from JavaScript fundamentals to building useful React applications.",
    "React makes it easier to build interfaces from small reusable pieces. Start with components, props, state, and events. Then learn effects, routing, forms, and data fetching. Build a small project after every concept instead of only watching tutorials.",
    "Development",
    ["react", "javascript"],
    ava,
  ],
  [
    "Designing APIs that are a joy to use",
    "A few simple principles that make backend APIs predictable, secure, and pleasant for frontend teams.",
    "Good APIs have consistent naming, clear status codes, useful validation errors, and predictable response shapes. Keep authentication and authorization separate, validate every input, and document the contract. Small thoughtful details save hours for everyone using your API.",
    "Backend",
    ["api", "nodejs"],
    rohan,
  ],
  [
    "A calmer approach to creative work",
    "How small routines and clear constraints can make room for better ideas.",
    "Creativity does not always arrive on demand. Give yourself a small brief, remove distractions, and make a rough first version. Share it early, collect specific feedback, and improve one thing at a time. Consistency beats waiting for perfect inspiration.",
    "Lifestyle",
    ["creativity", "habits"],
    meera,
  ],
  [
    "What I learned building my first full-stack app",
    "Lessons about authentication, data models, and the value of shipping a small complete feature.",
    "My first full-stack project taught me that the hardest part is connecting all the pieces. Start with one end-to-end flow: create an account, submit a form, save it, and show the result. Add validation and error states before adding more features.",
    "Career",
    ["mern", "learning"],
    ava,
  ],
  [
    "MongoDB data modelling for beginners",
    "Understand documents, references, and the trade-offs behind common MongoDB schema choices.",
    "Embed data when it is small and naturally belongs to its parent. Reference data when it grows independently, is shared, or needs separate access patterns. Think about the queries your app must perform before choosing a schema.",
    "Backend",
    ["mongodb", "database"],
    rohan,
  ],
  [
    "A simple weekly writing habit",
    "A low-pressure system for turning notes and ideas into published posts.",
    "Keep a running list of questions you encounter during the week. Pick one question, write a rough answer, add an example, and edit for clarity. A repeatable 30-minute session can produce useful writing without needing a perfect schedule.",
    "Lifestyle",
    ["writing", "productivity"],
    meera,
  ],
];
for (let i = 0; i < samples.length; i++) {
  const [title, excerpt, content, category, tags, author] = samples[i];
  await Post.create({
    title,
    excerpt,
    content,
    category,
    tags,
    author: author._id,
    coverImage: `https://images.unsplash.com/photo-${["1498050108023-c5249f4df085", "1558494949-ef010cbdcc31", "1497366754035-f200968a6e72", "1519389950473-47ba0277781c", "1555949963-ff9fe0c870eb", "1455390582262-044cdeepa"][i % 6]}?auto=format&fit=crop&w=1200&q=80`,
    likes: i % 3 ? [ava._id] : [],
  });
}
console.log("Seed complete. Admin: admin@inkwell.dev / Password123!");
await mongoose.disconnect();

import { Router } from "express";
import {
  signup,
  login,
  me,
  updateProfile,
} from "../controllers/authController.js";
import {
  listPosts,
  getPost,
  createPost,
  updatePost,
  deletePost,
  toggleLike,
  addComment,
  myPosts,
} from "../controllers/postController.js";
import {
  stats,
  users,
  changeRole,
  deleteUser,
  allComments,
} from "../controllers/adminController.js";
import { protect, adminOnly } from "../middleware/auth.js";
const r = Router();
r.post("/auth/signup", signup);
r.post("/auth/login", login);
r.get("/auth/me", protect, me);
r.put("/users/profile", protect, updateProfile);
r.get("/posts", listPosts);
r.get("/posts/mine", protect, myPosts);
r.get("/posts/:id", getPost);
r.post("/posts", protect, createPost);
r.put("/posts/:id", protect, updatePost);
r.delete("/posts/:id", protect, deletePost);
r.post("/posts/:id/like", protect, toggleLike);
r.post("/posts/:id/comments", protect, addComment);
r.get("/admin/stats", protect, adminOnly, stats);
r.get("/admin/users", protect, adminOnly, users);
r.patch("/admin/users/:id/role", protect, adminOnly, changeRole);
r.delete("/admin/users/:id", protect, adminOnly, deleteUser);
r.get("/admin/comments", protect, adminOnly, allComments);
export default r;
